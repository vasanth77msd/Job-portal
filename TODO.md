# Implement Offer Letter Feature

## Steps from approved plan:
1. **Edit src/pages/recruiter/JobApplicants.tsx**: Add "Send Offer Letter" button/modal for shortlisted applicants with form (salary, startDate, offerDetails). useMutation POST /api/offer-letters.
2. **Edit src/pages/candidate/MyApplications.tsx**: Add offer letters section - query /api/offer-letters, list with download buttons (blob /download).
3. **Test**: Shortlist → Send offer → Verify JSON/PDF → Candidate download.
4. **Complete**: attempt_completion.

Progress: 2/4 complete. Recruiter JobApplicants.tsx and Candidate MyApplications.tsx updated with offer letter functionality (send/download).

