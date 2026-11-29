# Calendar half sheet and shared files update

Condition A was read only. No Firebase, Git operations, libraries or deployment added.

Changed files:
- src/App.tsx: reuse CreateForm and saveItem for both existing creation and inline calendar; add menu, file panel routing; reuse jump, source validation, temporary flash.
- src/KakaoDrawer.tsx: make the existing file item actionable.
- src/FilesPanel.tsx (new): screenshot-inspired white header, three category labels, active file underline, actual count, date groups, scrolling rows, file icons, filename search, information panel, separate source action.
- src/roomFiles.ts (new): message attachment data, B demo migration, derive file list from actual message attachments, strict source resolution.
- src/model.ts: optional validated attachment metadata.
- src/styles.css: additions scoped to half sheet and files.
- tests/files.test.mjs (new): four tests for transcript preservation, mapping, idempotent migration and invalid source handling.

Data: Original A Task 2 transcript retains all 20 messages and stable IDs. Original contains a filename instruction, not actual shared files. Five explicitly B-only demo sharing messages are appended, giving 25 messages. Names use four .pdf and one .pptx with ergonomics team 4 titles; no screenshot personal filenames copied. Each list row derives from its actual attachment message. No binary documents or downloads are claimed. Other rooms correctly show empty file lists.

Calendar: chat + menu -> Talk Calendar opens inline ~50% panel, no blocking backdrop. Upper timeline and lower form independently scroll; reuse title/room/date/time/location fields, persistence and save callback. Cancel/back closes without saving. Existing global creation remains available. Input uses native date/time controls. Actual mobile keyboard/native pickers require device verification.

File source: validates room+message+attachment name, reuses existing jump, closes panels, scrolls original and flashes temporarily. Invalid targets display a toast. Back returns to file list or drawer as appropriate. File information does not jump automatically. Count is real (5), not screenshot's 154. Unimplemented photo/link sections stay labels, no advertisement/storage upsell or fake thumbnails added.

Validation: 39/39 Node tests, TypeScript and Vite production build passed. Actual browser on separate local origin :5183 verified save, cancel, timeline PageUp while half sheet open, file info, exact source ID b-file-5, file/drawer back navigation, and existing opted-in synonym search and source jump. 320x740 had no horizontal overflow; file list scrollHeight719 > clientHeight499; half showed usable upper chat and independently scrollable form. Cancel kept timeline scrollTop2278 unchanged. 390x844 inspected too. Test schedule saved only in verification origin, not user's :5180 data. Physical phone keyboard, native date picker and touch scrolling not tested.
