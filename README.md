# CppValley video courses

The two syllabuses live in src/data/video-courses.ts. Each lesson has a permanent ID matching the recording plan in Ascent. The older YouTube library is separate. Never pull channel videos into the course player automatically.

## Publishing a free preview

Record a dedicated lesson, check the audio and code, and confirm that embedding is enabled. Add its lesson ID and 11-character YouTube ID to the previews object. The course page displays a player only when a preview is present. Opening a preview is free. This public map must never contain paid lesson URLs.

Paid enrollment, checkout and server-authorized playback are pending. Current video waitlist preferences are boolean Supabase Auth metadata fields cppvalley_hft_video_interest and cppvalley_ai_video_interest. Keep old project interests separate and check current consent before any launch emails. No automatic emails.

Run npm ci, npm run lint and npm run build for development checks.
