# GitHub issues guide

Read this file at the start of every chat before writing code, and follow it until the chat ends. Tracking is part of the task. Do not finish implementation work while the matching issue and milestone are stale.

Use whatever GitHub access this session already has (`gh`, or the GitHub integration). If GitHub is unreachable, say so and stop implementation until tracking can be done. Do not keep a private todo list instead of GitHub issues.

## Repository

1. Resolve the repo from `git remote -v`. Prefer `origin`.
2. If there is no remote, ask for `owner/repo` and do not create issues against a guessed repository.
3. Record `owner/repo` and the default branch in your first status update.

## Start of every chat

Before editing files:

1. Read the user request and restate it as one outcome.
2. List open milestones (`gh api repos/{owner}/{repo}/milestones --jq '.[] | {number,title,open_issues,closed_issues,due_on,description}'`).
3. Search open issues for that outcome (`gh issue list --repo {owner}/{repo} --state open --limit 50`, then `gh issue view` on candidates).
4. Attach the work to exactly one existing issue, or create one issue before the first code change.
5. Name the issue number and milestone in the first reply that starts real work. Example: `Tracking: #12 in milestone "Alpha"`.

If the request covers several outcomes, split it into one issue per outcome. Work the issues in the order the user cares about. Do not bundle unrelated outcomes into one issue to save a write.

## What becomes an issue

Create or update an issue when the chat will change the product, the repo, or a decision that later work depends on.

| Situation | Action |
| --- | --- |
| New behavior, fix, or chore with a clear done state | One open issue before coding |
| Continuation of work already described by an open issue | Comment on that issue; do not open a duplicate |
| Bug found while doing something else | New issue, label `bug`, then finish or explicitly defer it |
| Scope grows beyond the issue's acceptance criteria | Comment the addition. If it is a separate outcome, open a new issue and leave the original criteria intact |
| Pure question, review, or explanation with no repo change | No issue |

## Issue shape

Title: imperative, specific, under 80 characters. Say the outcome. `Add save draft on the editor` is valid. `Updates` is not.

Body, in this order:

```markdown
## Outcome
What will be true when this is done. One or two sentences.

## Acceptance criteria
- [ ] Observable check a reviewer can verify
- [ ] Another check

## Notes
Constraints, links, and decisions. Omit this section if there is nothing to record.
```

Rules:

- Every criterion is a checkbox that can be ticked from the diff or a manual check.
- Put decisions in a comment, then fold the result into `Notes` only when it changes the criteria.
- One milestone per issue, or an explicit comment `Milestone: none` when the user says the work is unscheduled. Do not leave milestone assignment blank by accident.
- Apply one type label: `feature`, `bug`, `chore`, or `docs`. Create a missing label once (`gh label create`) and reuse it. Do not invent a second label scheme in the same repo.
- Do not assign people unless the user names an assignee.

Create with:

```bash
gh issue create --repo OWNER/REPO \
  --title "TITLE" \
  --milestone "MILESTONE" \
  --label "feature" \
  --body "$(cat <<'EOF'
## Outcome
...

## Acceptance criteria
- [ ] ...

## Notes
...
EOF
)"
```

## While working

- Reference the issue in commits and pull requests: `Add draft save (#12)`.
- When opening a PR, put `Closes #12` in the body only if merging the PR fully meets every acceptance criterion. Otherwise write `Refs #12`.
- Comment on the issue when a criterion is met, when you are blocked, or when a decision changes scope. Keep the comment factual: what changed, what is left, link to commit or PR.
- Tick acceptance checkboxes in the issue body as they become true. Do this in the same session as the change, not in a later cleanup pass.
- Do not close an issue with open checkboxes unless the user drops those criteria. If they drop one, edit the body and comment that they dropped it.

## End of every chat that changed the repo

1. Update the issue body checkboxes.
2. Comment with what landed, what did not, and the PR or commit URL.
3. Close the issue only when every remaining acceptance criterion is met.
4. Re-read the milestone. If every issue in it is closed, close the milestone and comment on the last issue: `Milestone "NAME" is complete and closed.`
5. If the milestone is still open, do not rewrite its description to add a percentage. Issue open/closed state is the progress record.
6. In the final user reply, list each touched issue as `#N — open|closed` and the milestone status in one line.

## Milestones

- Use milestones for shipped slices of the product (alpha, beta, a named release). Do not create a milestone per chat, per day, or per file.
- Do not create, rename, or delete a milestone unless the user asks. If no milestone fits, say so and ask which milestone to use before creating one.
- Move an issue between milestones only when the user changes the slice it belongs to. Comment on the issue with the old milestone, the new one, and the reason.
- Due dates come from the user. Do not invent one.
- An empty milestone (zero open and zero closed issues) is unused. Mention it; do not delete it unless asked.

## Duplicates and drift

Before `gh issue create`, search titles and bodies. If a match exists, update that issue. If two open issues describe the same outcome, comment on the newer one that it duplicates the older, link them, and ask the user before closing either.

If the code and the issue disagree, the issue is wrong until someone edits it. Update the issue in the same chat as the code change so the next session reads the current outcome.

## Definition of done for the agent

A session that changed the repo is done only when all of these are true:

- An issue exists for each outcome touched.
- That issue's checkboxes match the code that was just written.
- The latest comment states what landed and what is left.
- The issue is closed, or it stays open with unmet criteria still unchecked.
- The issue sits in the correct milestone, and that milestone is closed when it has no open issues.
- The user-facing reply names `#N` and the milestone.
