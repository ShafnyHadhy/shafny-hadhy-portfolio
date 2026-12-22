export const scenarios = [
  ['Push to main', 'A change to job search is ready for release.'],
  ['Pull request', 'The same change is awaiting review. Can a green check deploy it?'],
  ['Invalid schema', 'The commit contains an invalid Prisma schema.'],
  ['Newer commit', 'Another push arrives while CI validates the first commit.'],
  ['Connection failure', 'The runner cannot reach the Oracle Cloud server over the private network.'],
] as const

export const stages = ['Validate', 'Check event', 'Pin commit', 'Package', 'Connect', 'Deploy']
export const candidate = 'a72e8f1'
export const previous = '51bd920'
export const newer = 'c63def4'

export function simulate(scenario: number) {
  const records: { status: 'Passed' | 'Failed' | 'Skipped'; detail: string }[] = []
  function record(detail: string, status: 'Passed' | 'Failed' | 'Skipped' = 'Passed') {
    records.push({ status, detail })
  }
  if (scenario === 2) {
    record('Prisma rejected the schema. Fix the model and push again. Client generation and syntax checks did not run.', 'Failed')
    return records
  }
  record('GitHub Actions ran npm ci on Node.js 24, validated the Prisma schema, generated Prisma Client and checked JavaScript syntax.')
  if (scenario === 1) {
    record('CI passed, but a pull request is a review event. Only a successful push to main in this repository qualifies for deployment.', 'Skipped')
    return records
  }
  record('The successful CI run came from a push to main in the Job Board repository.')
  if (scenario === 3) {
    record('The validated commit ' + candidate + ' no longer matches main at ' + newer + '. The job exits before packaging. The newer commit needs its own checks.', 'Failed')
    return records
  }
  record('The runner checked out the exact commit from CI and confirmed that main still points to ' + candidate + '.')
  record('The release archive includes API source. Dependencies, generated files, Git metadata and the local environment file stay out.')
  if (scenario === 4) {
    record('The private connection failed. The archive stayed on the runner. Check network access before retrying.', 'Failed')
    return records
  }
  record('The runner reached the server over Tailscale and configured SSH with host key verification.')
  record('The runner transferred the archive over SCP and invoked the deployment script over SSH with the validated commit. This simulation assumes the script succeeds.')
  return records
}

export function releaseAt(scenario: number, count: number) {
  const log = simulate(scenario)
  const complete = count >= log.length
  const deployed = complete && log.length === stages.length && log.at(-1)?.status === 'Passed'
  return {
    complete, log,
    main: scenario === 1 ? previous : scenario === 3 && count >= 2 ? newer : candidate,
    live: deployed ? candidate : previous,
    outcome: !complete ? (count ? 'In progress' : 'Ready') : deployed ? 'Deployed' :
      log.at(-1)?.status === 'Skipped' ? 'CI only' : 'Stopped',
  }
}
