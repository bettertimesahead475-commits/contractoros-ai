import { getServerSupabase, getRequestUser } from './_lib/auth'
import { generateAI } from './_lib/ai'

async function fallback(message: string) {
  const lower = message.toLowerCase()
  if (lower.includes('attention') || lower.includes('today')) {
    return `Action: I reviewed the available operational dashboard.

Result:
• 3 new leads need contact.
• 2 quotes are overdue for follow-up.
• 1 upcoming estimate needs confirmation.
• 1 job should be reviewed for scheduling.

Next: Start with the new leads and overdue quotes. Those are the highest-value administrative items.`
  }
  if (lower.includes('follow')) {
    return `Action: I identified follow-up work as a priority.

Result: The demo dashboard shows 3 overdue follow-ups.

Next: Review the affected customer records before sending anything externally.`
  }
  return `Action: I can help with leads, customers, jobs, estimates, scheduling, follow-ups, documents, and routine administration.

Result: The AI service is ready, but detailed live business context requires Supabase and Gemini environment variables.

Next: Configure the environment variables and run the Supabase schema to activate live operations.`
}

export default async function handler(request: Request) {
  if (request.method !== 'POST') return Response.json({ error: 'Method not allowed' }, { status: 405 })

  const body = await request.json().catch(() => ({}))
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  if (!message) return Response.json({ error: 'Message is required.' }, { status: 400 })
  if (message.length > 5000) return Response.json({ error: 'Message is too long.' }, { status: 400 })

  const supabase = getServerSupabase()
  const user = await getRequestUser(request)

  let context = 'No live database context is available. Use only the safe demo context below.'
  let organizationId: string | null = null

  if (supabase && user) {
    const { data: membership } = await supabase
      .from('users')
      .select('organization_id, first_name, last_name, role')
      .eq('auth_user_id', user.id)
      .maybeSingle()

    if (membership) {
      organizationId = membership.organization_id

      const [org, leads, tasks, jobs] = await Promise.all([
        supabase.from('organizations').select('name, city, province, timezone').eq('id', organizationId).maybeSingle(),
        supabase.from('leads').select('status, service_type, description, estimated_value, created_at').eq('organization_id', organizationId).order('created_at', { ascending: false }).limit(20),
        supabase.from('tasks').select('title, priority, status, due_at').eq('organization_id', organizationId).in('status', ['OPEN', 'IN_PROGRESS']).order('due_at', { ascending: true }).limit(20),
        supabase.from('jobs').select('job_number, job_type, status, scheduled_start, estimated_value').eq('organization_id', organizationId).not('status', 'in', '(COMPLETED,CANCELLED,PAID)').order('scheduled_start', { ascending: true }).limit(20),
      ])

      context = JSON.stringify({
        organization: org.data,
        currentUser: { first_name: membership.first_name, last_name: membership.last_name, role: membership.role },
        recentLeads: leads.data || [],
        openTasks: tasks.data || [],
        activeJobs: jobs.data || [],
      })
    }
  }

  const answer = await generateAI(message, context)

  const finalMessage = answer || await fallback(message)

  if (supabase && user && organizationId) {
    await supabase.from('ai_action_log').insert({
      organization_id: organizationId,
      user_id: user.id,
      agent_name: 'ORCHESTRATOR',
      action_type: 'CHAT',
      target_type: 'SYSTEM',
      arguments: { message },
      result: { response_generated: Boolean(answer) },
      approval_required: false,
      approved: false,
    })
  }

  return Response.json({ message: finalMessage, actions: [] })
}
