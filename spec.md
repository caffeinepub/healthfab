# HealthFab

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Landing page with HealthFab branding, value proposition, and CTAs
- Symptom consultation flow: users select ENT or Physiotherapy category, describe symptoms, and receive basic advice
- Consultation tracking: first two consultations are low-cost (free or minimal fee), subsequent ones require premium membership
- Premium membership page with pricing and upgrade CTA
- User authentication so consultation history and membership status can be tracked
- Consultation history page showing past sessions and advice received
- Admin view to see all consultations submitted

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Set up authorization component for user login/registration
2. Backend: User profiles with consultation count and membership status; Consultation records (category, symptoms, advice, timestamp); Predefined advice logic for common ENT and physiotherapy symptoms
3. Frontend:
   - Landing page: hero, features, pricing tiers, CTA
   - Consultation form: category selector (ENT / Physiotherapy), symptom text input, submit
   - Advice result page: show generated advice based on keywords
   - Consultation history: list past consultations
   - Membership/pricing page: free tier (2 consultations) vs premium
   - Navigation header with auth controls
