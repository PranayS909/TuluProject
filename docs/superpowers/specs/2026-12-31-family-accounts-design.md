# Family accounts and weekly report: design

**Why:** parents can encourage a child learning Tulu without having to sign in and check.
Approved in conversation on 2026-12-31. Children don't have their own email.

## Approaches considered

| Approach | Trade-off |
|---|---|
| **Parent creates the child's sign-in (chosen)** | Permission is built in and no child email is needed. Needs one server function. |
| Child's own account, linked with a code | Simpler, but needs the child to have an email. |
| Child profiles inside the parent's sign-in | No child password, but every progress table and rule would have to change. |

## What it does

- A parent adds a child from the **Family** card on the Settings page: name, username, password, and a tick to confirm they are the parent or guardian.
- The child signs in on the normal page with that username. Behind it is a Supabase user with a made-up address, `username@kids.learntulu.invalid`, which can never receive mail.
- Up to 6 children per parent and 2 parents per child. The first parent invites the second with a one-time code that lasts 24 hours.
- Parents see read-only progress and can reset the child's password. The child's Settings page names who can see their progress.
- Removing a child unlinks that parent. When the last parent leaves, or deletes their own account, the child's account is deleted too. A child can't delete their own account.
- One email per parent on Sunday evening (IST), covering all their children. Opt-in, with an unsubscribe link.
- A quiet week gets a short, kind note. After four quiet weeks in a row, that child is left out until they practise again.

## Calls made while building

- Daily practice is recorded for child accounts only, to keep collected data small. Finished lesson steps, finished units and story word checks count.
- A device forgets local lesson progress when a different person signs in, so siblings sharing a tablet each get credit.
- Not included: linking existing accounts that have their own email; verified parental consent beyond the tick box.
