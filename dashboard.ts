import { getServerSupabase, getRequestUser } from './_lib/auth'

export default async function handler(request: Request) {
  if (request.method !== 'GET') return Response.json({ error: 'Method not allowed' }, { status: 405 })

  const supabase = getServerSupabase()
  const user = await getRequestUser(request)

  if (!supabase || !user) {
    return Response.json({
      newLeads: 7,
      openEstimates: 4,
      openJobs: 13,
      overdueFollowups: 3,
      attention: [
        { severity: 'HIGH', title: 'New leads need contact', detail: '3 new inquiries have not been contacted.' },
        { severity: 'HIGH', title: 'Quotes need follow-up', detail: '2 quotes have been waiting more than 3 days.' },
        { severity: 'MEDIUM', title: 'Appointment confirmation', detail: '1 upcoming estimate still needs confirmation.' },
        { severity: 'MEDIUM', title: 'Scheduling review', detail: '1 job should be reviewed for a possible scheduling conflict.' }
      ],
      demo: true,
    })
  }

  const { data: membership } = await supabase
    .from('users')
    .select('organization_id')
    .eq('auth_user_id', user.id)
    .maybeSingle()

  if (!membership) return Response.json({ error: 'User is not associated with an organization.' }, { status: 403 })

  const org = membership.organization_id
  const [newLeads, estimates, jobs, tasks] = await Promise.all([
    supabase.from('leads').select('id', { count: 'exact', head: true }).eq('organization_id', org).eq('status', 'NEW'),
    supabase.from('estimates').select('id', { count: 'exact', head: true }).in('status', ['DRAFT', 'SENT', 'FOLLOW_UP']),
    supabase.from('jobs').select('id', { count: 'exact', head: true }).in('status', ['APPROVED', 'SCHEDULED', 'MATERIALS_ORDERED', 'IN_PROGRESS', 'ON_HOLD']),
    supabase.from('tasks').select('id', { count: 'exact', head: true }).eq('organization_id', org).in('status', ['OPEN', 'IN_PROGRESS']).lt('due_at', new Date().toISOString()),
  ])

  return Response.json({
    newLeads: newLeads.count || 0,
    openEstimates: estimates.count || 0,
    openJobs: jobs.count || 0,
    overdueFollowups: tasks.count || 0,
    attention: [],
    demo: false,
  })
}
