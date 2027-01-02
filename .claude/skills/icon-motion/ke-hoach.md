# Kế hoạch làm toàn bộ icon (Linh duyệt 29/12/2026: làm liên tục, điều phối đến khi xong)

> Số đo trong file này viết trước 31/12/2026 theo khung 18 x 18. Khung nay là 24 x 24: quãng dịch và toạ độ nhân 4/3; góc, tỉ lệ, thời gian giữ nguyên.

3.360 icon ngoài 35 icon đã duyệt, 100 icon của `dot-100.md` và 6 `loader` để trống có chủ đích (không bao giờ làm). Chia 672 nhóm, 34 đợt; icon có dấu phụ làm trước, cùng họ đi liền nhau. Sinh bằng `scripts/motion-vat/ke-hoach.cjs`, chạy một lần; từ đây sửa tay, đừng sinh lại.

## Phiên nào làm phần nào
| Phiên | Nhánh | Việc | File ghi riêng |
|---|---|---|---|
| 1 (phiên chính, gom và báo Linh) | `claude/motion-theo-vat` | `dot-100.md` nhóm 1 đến 10, rồi đợt 2, 4, 6... | `dot-100.md`, `nhat-ky.md` |
| 2 | `claude/motion-phien-2` | `dot-100.md` nhóm 11 đến 20, rồi đợt 3, 5, 7... | `tien-do-2.md`, `nhat-ky-2.md` |

Cách làm việc của một phiên: `phien.md`. Trước mỗi đợt, người điều phối viết ý cho 20 nhóm từ hình thật vào file ghi riêng của phiên.

## Danh sách

### Đợt 2
1. archive-bookmark, archive-check, archive-clock, archive-download, archive-minus
2. archive-plus, archive-search, archive-sparkle, box-archive-2-download, box-archive-download
3. clipboard-clock, clipboard-link, clipboard-slash, clipboard-user, file-alert
4. file-ban, file-bookmark, file-clock, file-cloud, file-heart
5. file-key, file-link, file-lock, file-minus, file-play
6. file-refresh, file-settings, file-shield, file-sparkle, file-star
7. file-user, file-xmark, folder-alert, folder-ban, folder-bolt
8. folder-bookmark, folder-clock, folder-cloud, folder-dots, folder-heart
9. folder-key, folder-link, folder-minus, folder-pen, folder-play
10. folder-refresh, folder-search, folder-settings, folder-shield, folder-sparkle
11. folder-star, folder-user, folder-xmark, square-dashed-text-minus, square-dashed-text-plus
12. square-dashed-text-xmark, tabs-minus, tabs-plus, text-minus, text-plus
13. text-xmark, circle-dotted-user, circle-user-ban, circle-user-check, circle-user-minus
14. circle-user-plus, circle-user-sparkle, hexagon-user, people-alert, shield-user
15. side-profile-heart, side-profile-sparkle, square-user-minus, square-user-plus, square-user-sparkle
16. user-alert, user-ban, user-bookmark, user-clock, user-cloud
17. user-dots, user-heart, user-key, user-laptop-sparkle, user-link
18. user-pin, user-refresh, user-shield, user-sparkle, user-star
19. users-bookmark, users-check, users-cloud, users-dots, users-heart
20. users-key, users-link, users-lock, users-minus, users-pin

### Đợt 3
1. users-plus, users-search, users-settings, users-shield, users-sparkle
2. users-star, window-user, chat-bubble-check, chat-bubble-clock, chat-bubble-heart
3. chat-bubble-lock, chat-bubble-pen, chat-bubble-plus, chat-bubble-sparkle, chat-bubble-star
4. chat-bubble-user, envelope-alert, envelope-ban, envelope-clock, envelope-heart
5. envelope-minus, envelope-open-check, envelope-open-heart, envelope-pen, envelope-sparkle
6. feather-2-plus, feather-2-sparkle, feather-plus, message-check, message-clock
7. message-heart, message-lock, message-pen, message-plus, message-sparkle
8. message-star, message-user, msg-check, msg-clock, msg-heart
9. msg-lock, msg-pen, msg-plus, msg-sparkle, msg-star
10. msg-user, paper-plane-4-clock, paper-plane-4-link, paperclip-minus, paperclip-plus
11. pen-draw-sparkle, pen-plus, pen-sparkle, task-search, hexagon-sparkle
12. arrow-bold-right-sparkle, arrow-rotate-anticlockwise-check, arrow-rotate-anticlockwise-slash, arrow-rotate-anticlockwise-xmark, arrow-rotate-clockwise-plus
13. arrow-rotate-clockwise-slash, cloud-refresh, refresh-anticlockwise-slash, refresh-clockwise-slash, reuse-plus
14. shuffle-sparkle, square-dashed-download, square-dashed-upload, window-download, window-refresh
15. circle-check-plus, circle-copy-plus, circle-dashed-check, circle-dashed-xmark, circle-info-sparkle
16. clone-plus, clone-xmark, copies-plus, duplicate-plus, eye-2-slash
17. gear-3-sparkle, grid-check, grid-circle-plus, grid-dots, grid-plus
18. grid-search, grid-sparkle, hexagon-check, square-dashed-minus, square-dashed-plus
19. square-grid-dots, stack-2-plus, stack-3-plus, stack-x-plus, stack-y-plus
20. table-cols-minus, table-cols-plus, table-download, table-lock, table-rows-minus

### Đợt 4
1. table-rows-plus, table-search, table-settings, table-sparkle, table-user
2. trash-slash, trash-xmark, window-alert, window-ban, window-clock
3. window-settings, window-sparkle, filter-2-minus, filter-2-plus, filter-minus
4. filter-plus, magnifier-alert, magnifier-check, magnifier-slash, magnifier-sparkle
5. magnifier-star, window-search, broom-sparkle, eraser-sparkle, image-minus
6. image-plus, link-2-slash, link-4-slash, link-5-slash, link-minus
7. link-plus, link-slash, paintbrush-sparkle, paragraph-check, text-a-sparkle
8. text-sparkle, bell-minus, calendar-alert, calendar-bolt, calendar-bookmark
9. calendar-cloud, calendar-dots, calendar-download, calendar-key, calendar-link
10. calendar-lock, calendar-minus, calendar-pen, calendar-pin, calendar-refresh
11. calendar-search, calendar-settings, calendar-shield, calendar-sparkle, calendar-star
12. calendar-user, circle-dashed-clock, circle-dotted-clock, clock-minus, clock-plus
13. hourglass-clock, stopwatch-bolt, hand-2-shield, input-password-alert, input-password-check
14. input-password-settings, input-password-xmark, lock-key, scan-lock, shield-alert
15. shield-check, shield-key, shield-lock, shield-slash, window-key
16. window-lock, window-shield, globe-lock, globe-search, lightbulb-sparkle
17. presentation-screen-check, presentation-screen-link, presentation-screen-minus, presentation-screen-play, presentation-screen-plus
18. presentation-screen-sparkle, suitcase-alert, suitcase-bolt, suitcase-bookmark, suitcase-check
19. suitcase-clock, suitcase-cloud, suitcase-heart, suitcase-key, suitcase-link
20. suitcase-lock, suitcase-minus, suitcase-pen, suitcase-pin, suitcase-plus

### Đợt 5
1. suitcase-refresh, suitcase-search, suitcase-settings, suitcase-shield, suitcase-sparkle
2. suitcase-star, suitcase-user, wallet-2-check, wallet-2-key, wallet-check
3. wallet-key, bag-alert, bag-check, bag-clock, bag-link
4. bag-minus, bag-pen, bag-plus, bag-refresh, bag-search
5. bag-user, bag-xmark, box-2-check, box-2-clock, box-2-minus
6. box-2-plus, box-2-search, box-alert, box-check, box-clock
7. box-heart, box-lock, box-minus, box-pin, box-plus
8. box-search, box-shield, box-sparkle, credit-card-alert, credit-card-check
9. credit-card-heart, credit-card-lock, credit-card-minus, credit-card-pen, credit-card-plus
10. credit-card-refresh, side-profile-question, signboard-check, truck-alert, truck-check
11. truck-clock, truck-heart, truck-pen, truck-pin, truck-refresh
12. truck-search, house-alert, house-bolt, house-bookmark, house-cloud
13. house-dots, house-link, house-minus, house-pen, house-pin
14. house-search, house-settings, house-shield, house-sparkle, house-star
15. house-user, office-user, battery-alert, brain-sparkle, connect-plus
16. monitor-settings, phone-check, phone-dots, phone-plus, phone-slash
17. plug-3-sparkle, plug-sparkle, microphone-2-slash, microphone-slash, music-note-2-plus
18. music-note-2-sparkle, music-note-slash, music-note-sparkle, music-plus, volume-minus
19. volume-plus, volume-xmark, bolt-lightning-slash, camera-sparkle, circle-plus-minus
20. clapperboard-play, cloud-play, dark-mode-sparkle, eye-sparkle, film-play

### Đợt 6
1. image-sparkle, photo-minus, photo-plus, scissors-sparkle, square-dashed-sparkle
2. square-plus-minus, crosshairs-2-slash, crosshairs-slash, earth-alert, earth-check
3. earth-lock, earth-pin, earth-search, earth-shield, map-alert
4. map-check, map-clock, map-download, map-heart, map-link
5. map-lock, map-minus, map-pen, map-pin, map-plus
6. map-refresh, map-search, map-settings, map-star, map-xmark
7. pin-check, pin-clock, pin-heart, pin-link, pin-lock
8. pin-minus, pin-pen, pin-plus, pin-refresh, pin-search
9. pin-settings, pin-slash, pin-star, pin-tack-slash, route-alert
10. plane-slash, square-chart-bookmark, square-chart-heart, square-chart-lock, square-chart-minus
11. square-chart-pen, square-chart-plus, square-chart-search, square-chart-settings, bolt-slash
12. cloud-slash, moon-cloud, moon-cloud-bolt, rainbow-cloud, sun-cloud
13. sun-cloud-bolt, bookmark-check, bookmark-minus, bookmark-plus, bookmark-slash
14. heart-2-lock, heart-2-minus, heart-2-plus, heart-2-slash, heart-2-sparkle
15. heart-2-user, heart-lock, heart-minus, heart-slash, heart-sparkle
16. heart-user, label-3-check, label-3-minus, label-3-plus, label-3-slash
17. label-info, label-minus, label-plus, star-2-slash, star-lock
18. star-minus, star-plus, star-slash, star-user, tag-check
19. tag-minus, tag-plus, tag-slash, window-bookmark, window-heart
20. book-settings, brackets-curly-dots, brackets-curly-sparkle, brackets-square-dots, button-plus

### Đợt 7
1. code-dots, database-check, database-cloud, database-key, database-lock
2. database-minus, database-pen, database-plus, database-search, design-file-download
3. design-file-plus, edit-square-plus, grid-layout-rows-sparkle, hexadecagon-star, lasso-sparkle
4. layers-minus, layers-plus, magic-wand-sparkle, magnet-bolt, window-link
5. window-minus, window-plus, book-bookmark, notebook-bookmark, notebook-clock
6. ruler-pen, smoking-ban, burger-slash, balloon-heart, hand-2-ban
7. hand-check, bug-slash, dog-slash, droplet-slash, flame-slash
8. mobile-heart, ranking-star, watch-2-heart, bomb-sparkle, gem-sparkle
9. glasses-heart, cube-settings, image-depth-sparkle, archive-content, archive-content-2
10. archive-export, archive-export-2, archive-pencil, archive-sync, box-archive
11. brochure, clipboard-arrow-in, clipboard-arrow-out, clipboard-content, clipboard-document
12. clipboard-list, copy-delete, desktop-arrow-down, desktop-arrow-up, file-arrow-in
13. file-clip, file-content, file-feather, file-image, file-music
14. file-pointer, file-replace, file-send, file-tree, file-zip
15. file-zip-2, files, files-2, files-content, find-edit
16. finder, floppy-disk, folder-2, folder-2-open, folder-3
17. folder-4, folder-5, folder-5-open, folder-clip, folder-content
18. folder-content-2, folder-feather, folder-music, folder-pointer, folder-replace
19. folder-send, folder-tree, folders, gif, inbox-arrow-down
20. inbox-arrow-up, inbox-stack, license, list-tree, newspaper

### Đợt 8
1. note, note-2, note-3, note-4, notes
2. page, page-2, report-file, square-dashed-text, tabs
3. address-book, child, child-head, circle-user-sparkle-2, contacts
4. crowd, doctor, house-user-2, id-badge, id-badge-2
5. interview, membership, msg-bubble-user, octagon-user, people
6. people-2, people-3, people-roof, people-roof-2, person
7. person-arrow-down, person-arrow-up, person-dress, person-dress-arrow-down, person-dress-arrow-up
8. side-profile, side-profile-2, side-profile-connection, side-profile-headphones, social-distancing
9. square-user, square-user-sparkle-2, take-selfie, trainer, user-alien
10. user-arrow-left, user-arrow-right, user-bubble-check, user-cap, user-change
11. user-construction-worker, user-contact, user-crown, user-designer, user-developer
12. user-feather, user-focus, user-gallery, user-globe, user-group
13. user-history, user-laptop, user-list, user-long-hair, user-long-hair-2
14. user-long-hair-3, user-long-hair-4, user-long-hair-badge, user-long-hair-shirt, user-mandalorian
15. user-msg, user-music, user-phone, user-position, user-short-hair
16. user-short-hair-2, user-short-hair-3, user-short-hair-4, user-short-hair-5, user-short-hair-badge
17. user-short-hair-shirt, user-update, user-voice, user-voice-2, users-2
18. users-3, users-4, users-5, users-6, users-coin
19. users-flag, users-separation, users-shaking-hands, at-sign, blog
20. chat-bot, chat-bubble-arrow-right, chat-bubble-clip, chat-bubble-content, chat-bubble-flag

### Đợt 9
1. chat-bubble-forward, chat-bubble-quote, chat-bubble-smile, chat-bubble-user-2, chat-bubble-writing
2. chat-info, chat-task, chats, circle-compose, circle-compose-2
3. circle-compose-3, compose, compose-2, compose-3, connected-dots
4. connected-dots-2, connected-dots-3, connected-dots-4, connected-dots-5, content-notification
5. embed, envelope-arrow-right, envelope-clip, envelope-content, envelope-feather
6. envelope-notification, envelope-phone, envelopes, help-chat, language
7. locked-chat, mailbox, message, message-arrow-right, message-bubble-user
8. message-clip, message-content, message-flag, message-forward, message-quote
9. message-smile, message-writing, messages, msg-2, msg-arrow-right
10. msg-clip, msg-content, msg-dotted, msg-flag, msg-forward
11. msg-pen-content, msg-quote, msg-smile, msgs-2, newspaper-2
12. notification, paper-plane-2, paper-plane-3, paper-plane-4, paper-plane-fast
13. paperclip-2, pen-2, pen-draw, pen-nib, pen-nib-2
14. pen-nib-3, pen-writing, pen-writing-2, pen-writing-3, pen-writing-4
15. pen-writing-5, pen-writing-6, pen-writing-7, pen-writing-8, task
16. task-2, thread, circle-number-one, dot-formation, peace
17. picnic-table, priority-high-2, priority-low-2, priority-medium-2, slash-circle
18. square-number-one, airplay, archive-2, arrow-anticlockwise-text, arrow-back-to-bottom-left
19. arrow-back-to-bottom-right, arrow-back-to-up-left, arrow-back-to-up-right, arrow-bold-down, arrow-bold-down-from-line
20. arrow-bold-down-to-line, arrow-bold-left, arrow-bold-left-from-line, arrow-bold-left-to-line, arrow-bold-right

### Đợt 10
1. arrow-bold-right-from-line, arrow-bold-right-to-line, arrow-bold-up, arrow-bold-up-from-line, arrow-bold-up-to-line
2. arrow-corner-bottom-left, arrow-corner-bottom-right, arrow-corner-up-left, arrow-corner-up-right, arrow-dashed-rotate-anticlockwise
3. arrow-dashed-rotate-clockwise, arrow-diagonal-in, arrow-diagonal-in-2, arrow-door-in, arrow-door-in-2
4. arrow-door-out, arrow-door-out-2, arrow-door-out-3, arrow-dot-rotate-anticlockwise, arrow-dot-rotate-clockwise
5. arrow-dotted-rotate-anticlockwise, arrow-down-from-line, arrow-down-left, arrow-down-right, arrow-down-to-line
6. arrow-from-corner-bottom-left, arrow-from-corner-bottom-right, arrow-from-corner-up-left, arrow-from-corner-up-right, arrow-left-from-line
7. arrow-left-to-line, arrow-move-to-bottom, arrow-move-to-top, arrow-persp-door-in, arrow-persp-door-out
8. arrow-right-from-line, arrow-right-to-line, arrow-rotate-anticlockwise, arrow-rotate-clockwise, arrow-symbol-down
9. arrow-symbol-down-left, arrow-symbol-down-right, arrow-symbol-left, arrow-symbol-right, arrow-symbol-up
10. arrow-symbol-up-left, arrow-symbol-up-right, arrow-through-circle-right, arrow-through-line-down, arrow-through-line-left
11. arrow-through-line-right, arrow-through-line-up, arrow-to-corner-bottom-left, arrow-to-corner-bottom-right, arrow-to-corner-top-left
12. arrow-to-corner-top-right, arrow-trend-down, arrow-trend-up, arrow-triangle-line-down, arrow-triangle-line-expand
13. arrow-triangle-line-expand-diagonal, arrow-triangle-line-expand-diagonal-2, arrow-triangle-line-expand-diagonal-3, arrow-triangle-line-expand-diagonal-4, arrow-triangle-line-left
14. arrow-triangle-line-minimize-diagonal, arrow-triangle-line-minimize-diagonal-2, arrow-triangle-line-right, arrow-triangle-line-up, arrow-turn-down
15. arrow-turn-down-2, arrow-turn-left, arrow-turn-left-2, arrow-turn-right, arrow-turn-right-2
16. arrow-turn-up, arrow-turn-up-2, arrow-up-down-trail, arrow-up-from-line, arrow-up-left
17. arrow-up-right, arrow-up-to-line, arrows-all-directions, arrows-bold-opposite-direction, arrows-converge
18. arrows-cross, arrows-diagonal-opposite-direction, arrows-diagonal-opposite-direction-2, arrows-expand, arrows-expand-diagonal
19. arrows-expand-diagonal-2, arrows-expand-diagonal-3, arrows-expand-diagonal-4, arrows-expand-diagonal-5, arrows-expand-diagonal-6
20. arrows-expand-x, arrows-expand-y, arrows-filter, arrows-from-line-x, arrows-from-line-y

### Đợt 11
1. arrows-left-right-trail, arrows-opposite-direction-x, arrows-opposite-direction-y, arrows-reduce-diagonal, arrows-reduce-diagonal-2
2. arrows-reduce-x, arrows-reduce-y, arrows-rotate-center, arrows-spin, arrows-through-line-x
3. arrows-through-line-y, arrows-to-center, arrows-to-line-x, arrows-to-line-y, arrows-transaction
4. arrows-up-right-down-left, ascending-sorting, ascending-sorting-2, aspect-ratio-horizontal, aspect-ratio-horizontal-2
5. aspect-ratio-square, aspect-ratio-square-2, aspect-ratio-vertical, aspect-ratio-vertical-2, branch-merge
6. branch-out, caret-all-directions, caret-down, caret-down-from-line, caret-down-to-line
7. caret-expand-x, caret-expand-y, caret-left, caret-left-from-line, caret-left-to-line
8. caret-maximize, caret-maximize-diagonal, caret-maximize-diagonal-2, caret-minimize, caret-minimize-diagonal
9. caret-minimize-diagonal-2, caret-reduce-x, caret-reduce-y, caret-right, caret-right-from-line
10. caret-right-to-line, caret-up, caret-up-from-line, caret-up-right-down-left, caret-up-to-line
11. check-box-arrow, chevron-all-directions, chevron-down, chevron-expand-x, chevron-expand-y
12. chevron-left, chevron-left-to-line, chevron-maximize-diagonal, chevron-maximize-diagonal-2, chevron-minimize-diagonal
13. chevron-minimize-diagonal-2, chevron-reduce-x, chevron-reduce-y, chevron-right, chevron-right-to-line
14. chevron-square-all-directions, chevron-up, chevron-up-right-down-left, circle-arrow-down, circle-arrow-in
15. circle-arrow-left, circle-arrow-out, circle-arrow-right, circle-arrow-up, circle-arrows-opposite-direction
16. circle-caret-down, circle-caret-left, circle-caret-right, circle-caret-up, circle-chevron-down
17. circle-chevron-expand, circle-chevron-expand-2, circle-chevron-left, circle-chevron-right, circle-chevron-up
18. circle-coin-in, circle-coin-out, circle-conversion, circle-dollar-down, circle-dollar-in
19. circle-dollar-out, circle-dollar-up, circle-half-arrow-down, circle-half-arrow-left, circle-half-arrow-right
20. circle-half-arrow-up, circle-half-dashed-arrow-right, circle-login, circle-logout, circle-open-arrow-down

### Đợt 12
1. circle-open-arrow-down-left, circle-open-arrow-down-right, circle-open-arrow-left, circle-open-arrow-right, circle-open-arrow-up
2. circle-open-arrow-up-left, circle-open-arrow-up-right, circle-sort-arrows, clock-rotate-anticlockwise, clock-rotate-clockwise
3. clock-rotate-clockwise-2, clock-rotate-clockwise-3, cloud-download-2, cloud-upload-2, conversion
4. currency-exchange, descending-sorting, descending-sorting-2, dollar-transaction, dollar-value-down
5. dollar-value-up, double-chevron-down, double-chevron-left, double-chevron-right, double-chevron-up
6. download-2, download-3, download-4, enter-door, enter-home
7. exit-door, expand, expand-2, expand-3, expand-wide
8. export, export-2, external-link, file-export, find-replace
9. focus, focus-center, folder-import, folder-import-2, follow-obj-down
10. follow-obj-down-left, follow-obj-down-right, follow-obj-left, follow-obj-right, follow-obj-up
11. follow-obj-up-left, follow-obj-up-right, full-screen, full-screen-2, full-screen-3
12. full-screen-4, history, history-2, hours-24, image-upscale
13. import, install, install-2, invoice-in, keys-left-right
14. keys-up-down, layer-back, layer-down, layer-front, layer-up
15. list-export, maximize-window, menu-arrow-left, menu-arrow-right, merge
16. merge-2, merge-3, minimize-window, money-transfer, move-obj-down
17. move-obj-down-2, move-obj-down-left, move-obj-down-right, move-obj-left, move-obj-right
18. move-obj-up, move-obj-up-2, move-obj-up-left, move-obj-up-right, obj-size-increase
19. obj-size-increase-x, obj-size-increase-y, obj-size-reduce, obj-size-reduce-x, obj-size-reduce-y
20. open-external, open-in-browser, open-in-new-window, open-rect-arrow-in, open-rect-arrow-out

### Đợt 13
1. organize-objs, orientation-landscape, orientation-portrait, pen-arrow-clockwise, percentage-arrow-down
2. percentage-arrow-up, pict-in-pict-bottom-left, pict-in-pict-bottom-right, pict-in-pict-top-left, pict-in-pict-top-right
3. play-rotate-clockwise, play-rotate-clockwise-2, power-lightning, rect-arrow-down, rect-arrow-down-left
4. rect-arrow-down-right, rect-arrow-left, rect-arrow-right, rect-arrow-up, rect-arrow-up-left
5. rect-arrow-up-right, rect-login, rect-logout, recycle, redo
6. redo-2, redo-3, reduce, reduce-2, refresh-2
7. refresh-3, refresh-3-anticlockwise-slash, refresh-3-clockwise-slash, refresh-anticlockwise, refresh-clockwise
8. repeat, repeat-2, repeat-3, repeat-4, repeat-once
9. replace-objs, resize-x, resize-y, return-key, reuse
10. rotate-image-anticlockwise, rotate-image-clockwise, rotate-obj-anticlockwise, rotate-obj-clockwise, rows-offset-left
11. rows-offset-right, screen-sharing, screen-sharing-off, scroll-x, scroll-y
12. separate-x, separate-y, share-all-left, share-all-right, share-left
13. share-left-2, share-left-3, share-left-4, share-right-2, share-right-3
14. share-right-4, share-up-left, share-up-left-2, share-up-right, share-up-right-2
15. sharing, shuffle, shuffle-2, sort-arrows, sort-bottom-to-middle
16. sort-bottom-to-top, sort-bottom-to-top-2, sort-down, sort-middle-to-bottom, sort-middle-to-top
17. sort-obj-bottom-to-top, sort-obj-top-to-bottom, sort-top-to-bottom, sort-top-to-bottom-2, sort-top-to-middle
18. sort-up, sort-vertical, sorting, split, split-2
19. split-3, split-4, split-three-ways, square-arrow-down, square-arrow-down-left
20. square-arrow-down-left-2, square-arrow-down-right, square-arrow-down-right-2, square-arrow-left, square-arrow-right

### Đợt 14
1. square-arrow-up, square-arrow-up-left, square-arrow-up-left-2, square-arrow-up-right, square-arrow-up-right-2
2. square-caret-down, square-caret-left, square-caret-right, square-caret-up, square-chevron-down
3. square-chevron-left, square-chevron-right, square-chevron-up, square-dotted-arrow-bottom-left, square-dotted-arrow-bottom-right
4. square-dotted-arrow-top-left, square-dotted-arrow-top-right, square-expand, square-move-obj-down-left, square-move-obj-down-right
5. square-move-obj-up-left, square-move-obj-up-right, subscription, subscription-2, swap
6. tab-close, tab-open, text-outdent-left, text-outdent-right, three-arrows-down
7. three-arrows-left, three-arrows-right, three-arrows-up, three-way-arrow-merge, three-way-arrow-split
8. tile-to-bottom, tile-to-left, tile-to-right, tile-to-top, tool-arrow
9. two-arrows-down, two-arrows-left, two-arrows-right, two-arrows-up, u-turn-to-down
10. u-turn-to-left, u-turn-to-right, u-turn-to-up, undo, undo-2
11. undo-3, ungroup, upload-2, upload-3, upload-4
12. v-shaped-arrow-down, v-shaped-arrow-left, v-shaped-arrow-right, v-shaped-arrow-up, window-expand-bottom-left
13. window-expand-bottom-right, window-expand-top-left, window-expand-top-right, window-resize-x, window-resize-x-2
14. window-resize-y, window-share, workflow, add-section, alert-info
15. alert-question, alert-warning, anchor, app-stack, badge-check
16. badge-check-2, ballot-circle, ballot-rect, ban, border
17. border-bottom, border-bottom-left, border-bottom-right, border-center-x, border-center-y
18. border-left, border-none, border-right, border-top, border-top-left
19. border-top-right, border-x, border-y, bullet-list, carousel
20. carousel-2, check-2, check-3, check-double, check-list

### Đợt 15
1. check-underline, checkbox-checked, checkbox-unchecked, circle-check-2, circle-check-3
2. circle-check-plus-2, circle-copy, circle-copy-2, circle-copy-plus-2, circle-dashed
3. circle-dots, circle-dots-vertical, circle-dotted, circle-grid-dots, circle-half-dashed-check
4. circle-half-dotted-check, circle-half-dotted-plus, circle-minus, circle-question, circle-sliders
5. circle-warning, circles, clone, clone-2, clone-dashed
6. clone-dashed-2, clone-plus-2, clone-xmark-2, copies, copies-2
7. copies-3, copies-4, copies-5, copies-plus-2, copy-2
8. divider-x, divider-x-dotted, divider-y, divider-y-dotted, dots
9. dots-vertical, duplicate, duplicate-2, duplicate-plus-2, expand-obj
10. expand-obj-2, eye-2, fill-loader, form, gauge
11. gauge-2, gauge-3, gauge-4, gauge-5, gauge-6
12. gauge-7, gear-2, gear-3, gear-4, gear-arrow-right
13. gear-keyhole, gears, grid, grid-2, grid-2x2
14. grid-3, grid-3x3, grid-4x4, grid-circle, grid-circle-list
15. grid-empty-obj-bottom-left, grid-empty-obj-bottom-right, grid-layout, grid-layout-2, grid-layout-3
16. grid-layout-4, grid-layout-5, grid-layout-6, grid-layout-7, grid-layout-8
17. grid-layout-9, grid-layout-10, grid-layout-11, grid-layout-cols, grid-layout-cols-3
18. grid-layout-rows, grid-layout-rows-3, grid-list, grid-obj-snap-to-bottom-left, grid-obj-snap-to-bottom-right
19. grid-obj-snap-to-top-left, grid-obj-snap-to-top-right, grid-plus-2, grid-rect-circle, grid-square-circle-plus
20. grid-system-2, grip-dots, grip-dots-vertical, hammer, input-field

### Đợt 16
1. input-search, layout-bottom, layout-footer, layout-header, layout-left
2. layout-main-content, layout-move-to-bottom, layout-move-to-left, layout-move-to-right, layout-move-to-top
3. layout-right, layout-sidebar, layout-top, light-switch, list-checkbox
4. list-checkbox-2, list-multiple-choice, list-radio, list-todo, loading-status
5. loading-status-2, menu, menu-2, menu-3, menu-4
6. menu-bars, menu-left, menu-left-2, menu-right, menu-right-2
7. move-to-bottom, move-to-left, move-to-right, move-to-top, nut
8. nut-2, object-selection, octagon-check, octagon-info, octagon-question
9. octagon-warning, pivot-table, position-bottom, position-bottom-left, position-bottom-right
10. position-center, position-left, position-right, position-top, position-top-left
11. position-top-right, profile-basic, progress-bar, quick-access, radio-checked
12. radio-unchecked, rect-center-x, rect-center-y, rect-layout-grid, rect-layout-grid-2
13. rect-layout-grid-3, rect-layout-grid-4, rect-layout-grid-5, scale-from-bottom-left, scale-from-bottom-left-2
14. scale-from-bottom-right, scale-from-bottom-right-2, scale-from-top-left, scale-from-top-left-2, scale-from-top-right
15. scale-from-top-right-2, scale-from-top-right-3, section, section-testimonial, select-dropdown
16. settings-wrench, sidebar-edit, sidebar-left, sidebar-left-2, sidebar-left-2-hide
17. sidebar-left-2-show, sidebar-left-3, sidebar-left-3-hide, sidebar-left-4, sidebar-left-4-hide
18. sidebar-left-4-show, sidebar-left-5-hide, sidebar-left-hide, sidebar-left-show, sidebar-right
19. sidebar-right-2, sidebar-right-3, sidebar-right-3-hide, sidebar-right-4, sidebar-right-4-hide
20. sidebar-right-4-show, sidebar-right-5-hide, sidebar-right-hide, sidebar-right-show, slider

### Đợt 17
1. sliders-2, sliders-2-vertical, sliders-3, sliders-3-vertical, sliders-4
2. sliders-vertical, slideshow, space-x, space-y, speedometer
3. speedometer-2, split-view, square-bars, square-bullet-list, square-check-3
4. square-dashed, square-dashed-2, square-dots, square-dots-vertical, square-dotted
5. square-grid, square-grid-2, square-grid-3, square-info, square-kanban
6. square-kanban-2, square-layout-grid, square-layout-grid-2, square-layout-grid-3, square-layout-grid-4
7. square-layout-grid-5, square-layout-grid-6, square-menu, square-minus, square-plus
8. square-question, square-settings, square-sliders, square-table, square-warning
9. square-xmark, stack-2, stack-3, stack-x, stack-x-2
10. stack-x-3, stack-y, stack-y-2, stack-y-3, steps-indicator
11. table, table-code, table-col-delete-left, table-col-delete-right, table-col-merge-left
12. table-col-merge-right, table-col-new-left, table-col-new-left-2, table-col-new-right, table-col-new-right-2
13. table-cols, table-cols-2, table-cols-merge, table-cols-minus-2, table-cols-plus-2
14. table-row-delete-bottom, table-row-delete-top, table-row-merge-bottom, table-row-merge-top, table-row-new-bottom
15. table-row-new-bottom-2, table-row-new-top, table-row-new-top-2, table-rows, table-rows-2
16. table-rows-2-cols-3, table-rows-3-cols-2, table-rows-3-cols-3, table-rows-merge, table-rows-minus-2
17. table-rows-plus-2, tasks, timeline-vertical-2, toggle, toggle-2
18. toggle-3, toggles, trash-2, trash-2-content, trash-content
19. window-bottom, window-bottom-left, window-bottom-right, window-center, window-edit
20. window-full-screen, window-left, window-minus-2, window-plus-2, window-right

### Đợt 18
1. window-top, window-top-left, window-top-right, wrench, wrench-screwdriver
2. bars-filter, circle-bars-filter, empty, eye-lens, filter-2
3. filter-2-off, filter-3, filter-off, magnifier-2, magnifier-3
4. magnifier-alert-2, magnifier-face-grin, magnifier-face-worried, magnifier-history, magnifier-sparkle-2
5. magnifier-star-2, quick-search, search-area, search-content, search-content-2
6. sort-alpha-ascending, sort-alpha-descending, sort-num-ascending, sort-num-descending, square-dashed-search-sparkle
7. add-above, add-below, add-magic, ball-crystal, blockquote
8. border-width, broom, chat-image, circle-dotted-image, circle-pencil
9. clear-text-formatting, clear-text-formatting-2, closing-quotation-mark, doodle, drop-cap
10. equation, equation-2, eraser, face-minus, face-plus
11. face-search, fill, float-left, float-right, gradient-2
12. heading-1, heading-2, heading-3, heading-4, heading-5
13. heading-6, highlighter, highlighter-2, indent-decrease, indent-decrease-2
14. indent-increase, indent-increase-2, letter-spacing, line-dashed, line-height
15. line-spacing, link-2, link-3, link-4, link-5
16. link-broken, markdown, numbers, obj-add, obj-remove
17. opening-quotation-mark, ordered-list, ordered-list-2, paragraph, paragraph-add
18. paragraph-clear, paragraph-spacing, pilcrow, pop-effect, post
19. post-2, quote, rename, scribble, signature
20. signature-2, signature-3, sparkle, sparkle-3, spell-check

### Đợt 19
1. square-dashed-image, square-streaming, string-contains, string-does-not-contain, string-ends-with
2. string-starts-with, subscript, superscript, text, text-a
3. text-adjust, text-align-center, text-align-center-2, text-align-justify, text-align-justify-2
4. text-align-left, text-align-left-2, text-align-right, text-align-right-2, text-area
5. text-bg-color, text-bold, text-color, text-color-2, text-columns
6. text-highlight, text-highlight-2, text-highlight-3, text-input, text-italic
7. text-lowercase, text-overline, text-prompt, text-scale-x, text-scale-y
8. text-selection, text-size, text-size-change, text-size-decrease, text-size-down
9. text-size-increase, text-size-up, text-strikethrough, text-title-case, text-to-image
10. text-to-image-2, text-tool, text-tool-2, text-tracking, text-underline
11. text-uppercase, transparent-image, type-scale, typography, typography-2
12. unordered-list, unordered-list-2, unordered-list-3, unordered-list-4, video-off
13. alarm-alert, alarm-check, alarm-minus, alarm-off, alarm-plus
14. bell-dot, bell-on, bell-snooze, calendar-alert-2, calendar-attachment
15. calendar-check-2, calendar-check-in, calendar-check-out, calendar-date, calendar-days
16. calendar-event, calendar-feather, calendar-grid, calendar-minus-2, calendar-phone
17. calendar-planning, calendar-plus-2, calendar-update, circle-half-dotted-clock, circle-half-dotted-sparkle
18. circle-infinity, clock-2, clock-snooze, hourglass-end, hourglass-start
19. infinity, progress-indicator-2, quick-timer, quickstart, sort-date-ascending
20. sort-date-descending, stopwatch, timer, timer-2, timer-progress

### Đợt 20
1. timer-progress-2, versions, versions-2, watch, watch-2
2. watch-3, wip, asterisk, circle-asterisk, circle-key
3. circle-lock, copy-id, cryptography, door-open, eye-scanner
4. facial-recognition, file-scan, fingerprint, flashlight, hand-holding-key
5. incognito, input-password, input-password-edit, input-password-pointer, key-2
6. key-3, key-4, key-nodes, law-shield, lock-circle
7. lock-circle-open, lock-circle-open-2, lock-open-2, lock-password, magic-shield
8. passport, password, password-2, person-door, scan-text
9. shield, shield-2, shield-globe, shield-halved, shield-keyhole
10. square-lock, atm-machine, balance-2, balance-off, balance-off-2
11. bank-statement, banking-mobile, bitcoin, bitcoin-2, circle-bitcoin
12. circle-coin-plus, circle-dollar, circle-percentage, circle-signal, clock-coins
13. coins, conference-room, copyright, decision-process, desk-name-plate
14. ethereum, gas-pump, gavel, globe-2, globe-3
15. globe-pointer, go-global, goal-flag, greek-temple, greek-temple-2
16. hand-holding-coin, hand-holding-coin-2, hand-holding-money, hand-holding-money-2, handshake
17. handshake-2, instant-money, investment, investment-2, investment-3
18. judge, judgement-negative, judgement-positive, lectern, lectern-2
19. lightbulb, lightbulb-2, lightbulb-3, marketing-target, money
20. money-bill, money-bill-coin, money-bills, money-bills-2, money-bills-dollar

### Đợt 21
1. money-dollar, money-refund, money-refund-2, name-plate, necktie
2. necktie-2, percentage, pickaxe, piggy-bank, pos
3. presentation, presentation-screen, presentation-screen-chart-cols, presentation-screen-chart-line, presentation-screen-chart-pie
4. presentation-screen-video, progress-circle-0-of-4, progress-circle-0-of-8, progress-circle-1-of-4, progress-circle-1-of-8
5. progress-circle-2-of-4, progress-circle-2-of-8, progress-circle-3-of-4, progress-circle-3-of-8, progress-circle-4-of-4
6. progress-circle-4-of-8, progress-circle-5-of-8, progress-circle-6-of-8, progress-circle-7-of-8, progress-circle-8-of-8
7. scale, scale-unbalanced, scale-unbalanced-2, shirt, square-timeline
8. suitcase, suitcase-2, suitcase-3, suitcase-4, suitcase-5
9. suitcase-6, suitcase-arrow-down, suitcase-clip, suitcase-dollar, suitcase-music
10. suitcase-pointer, summit-flag, tasks-2, top-hat, transaction-split
11. vault, vault-2, vault-3, vault-4, wallet-2
12. wallet-coin, wallet-coins, wallet-content, automated-logistics, automated-logistics-2
13. badge-dollar, bag-cursor, bag-out-for-delivery, bag-shopping-2, barcode
14. barcode-read, barcode-scan, basket-shopping, box, box-2
15. box-2-arrow-down, box-3, box-archive-2, box-archive-3, box-arrow-down
16. box-cart, box-door, box-scale, box-sparkle-2, cart-alert
17. cart-arrow-down, cart-bolt, cart-heart, cart-key, cart-minus
18. cart-pen, cart-plus, cart-refresh, cart-update, cart-user
19. circle-hashtag, coin, coin-stack, coupon, credit-card-contactless
20. credit-card-contactless-2, credit-card-reader, credit-card-signal, credit-cards, currency-dollar

### Đợt 22
1. currency-euro, currency-rupee, currency-sterling, currency-yen, discount
2. discount-code, discount-tag, document-scan, drone, forklift
3. gift-2, gift-3, gift-4, gift-card, hand-holding-box
4. hand-holding-gift, hand-truck, hashtag, headset, height-max
5. height-min, insert-crypto, insert-dollar, invoice, invoice-dollar
6. life-ring, money-bill-2, pallet, pallet-package, pos-2
7. promotion, purse, qrcode, receipt, receipt-2
8. receipt-3, receipt-4, scan, scan-code, scissors-coupon-2
9. shipping-container, shop, shop-2, shopping, signboard
10. size-lg, size-md, size-sm, storage-unit, storage-unit-2
11. storehouse, truck, truck-fast, vip-badge, wallet-3
12. width-max, width-min, apartment-building, armchair, basement
13. bathtub, bed, bed-double, bed-empty, bed-single
14. blueprint, bricks, brush-2, chair, chair-2
15. chair-3, chair-4, chair-5, church, church-2
16. city-building, construction-crane, desk-lamp, dresser, garage
17. hammer-2, hospital, house-2, house-3, house-4
18. house-5, house-6, house-7, house-8, house-9
19. house-dashboard, house-dashboard-2, house-dollar-sign, house-grin, house-minus-2
20. house-modern, house-modern-2, house-modern-3, house-modern-4, industry

### Đợt 23
1. office, office-2, office-3, paint-roller-2, pillow
2. playground, refrigerator, rope-stanchions, safety-helmet, sink
3. soap-dispenser, sofa, solar-panel, stairs, teepee
4. traffic-cone, washing-machine, ai-agents, ai-developer, antenna
5. antenna-2, artificial-intelligence, banking-online, battery, battery-charging
6. battery-full, battery-high, battery-low, battery-medium, brain-nodes
7. brain-nodes-2, circle-power-off, circuits, circuits-2, cloud-nodes
8. computer, connect, connection, connection-2, connection-3
9. cyborg, data-settings, decentralize, desktop-dock, device-connection
10. device-mockup, drawing-tablet, enter-key, face-robot, face-robot-2
11. face-robot-3, face-robot-4, gear-nodes, haptic, hard-drive
12. keyboard, keyboard-2, keyboard-2-cable, keyboard-2-hide-down, keyboard-2-mouse
13. keyboard-2-wireless, keyboard-3, keyboard-4, keyboard-4-cable, keyboard-4-hide-down
14. keyboard-4-mouse, keyboard-4-wireless, keyboard-cable, keyboard-hide-down, keyboard-mouse
15. keyboard-wireless, laptop, laptop-2, laptop-3, laptop-mobile
16. microchip, mobile, mobile-2, mobile-circuit, mobile-signal
17. mobile-touch, mobile-wave, mobile-wave-2, monitor, nodes
18. nodes-2, nodes-3, nodes-4, phone-call-cross, phone-call-forward
19. phone-call-incoming, phone-call-outgoing, phone-modern, phone-msg, phone-office
20. phone-old, phone-old-2, phone-rotary, phone-volume, plug

### Đợt 24
1. plug-2, plug-3, plug-off, plug-sensor, power-level
2. power-off, print, print-2, quick-actions, ram
3. robot, robot-2, robot-3, robot-4, robotic-arm
4. router, satellite, satellite-dish, server, signal
5. signal-2, signal-2-off, signal-off, tablet, tablet-mobile
6. tv, tv-2, tv-3, voicemail, wallet-2-circuit
7. wifi, wifi-off, workstation, workstation-2, bullhorn
8. circle-half-dashed-pause, circle-half-dashed-stop, circle-music-note, circle-pause, circle-stop
9. circle-waveform-lines, compact-disk, computer-speaker, dial, earphones
10. headphones-2, headphones-3, headphones-4, media-eject, media-fast-backwards
11. media-fast-forward, media-next, media-play-pause-toggle, media-playlist, media-previous
12. media-record, media-skip-to-end, media-skip-to-start, media-stop, megaphone
13. microphone-2, microphone-3, microphone-3-off, microphone-4, music-album
14. music-note, music-note-2, music-playlist, music-playlist-2, podcast
15. radio, radio-off, select-speaker, speaker, volume
16. volume-disabled, volume-down, volume-off, waveform-lines, adjust-contrast
17. adjust-contrast-2, album, album-2, album-3, animation-frames
18. aperture, auto-focus, balance, bolt-lightning, bolt-speed
19. camera-2, camera-2-off, camera-3, camera-3-off, camera-frame
20. camera-off, circle-bolt, circle-half-dashed-play, circle-half-dotted-one, circle-half-dotted-pause

### Đợt 25
1. circle-half-dotted-play, circle-half-dotted-stop, circle-image, circle-play, circles-5
2. clapperboard, clone-image-dashed, clone-video-dashed, cloud-streaming, computer-wallpaper
3. contrast, crop-alpha-grid, crop-rotate, curve, dark-light
4. dark-mode, file-gif, film, filters, focus-mode
5. focus-mode-off, gif-playback, hexagon-image, high-definition, image-binary
6. image-mountain, image-mountain-2, image-scale, image-sparkle-2, image-sparkle-3
7. images, images-2, images-3, img-4k, laptop-video
8. levels, live, live-off, love-movie, media-library
9. media-library-2, memories, monitor-video, movie, movie-reel
10. night-mode, night-mode-off, open-circle-bolt, photo, photo-album
11. photo-frame, photos, play-progress, playlist, playlist-2
12. playlist-3, playlist-4, progress-indicator, queue, record
13. remote-control, remote-control-2, scale-img-4k, scan-image, slo-mo
14. split-video, square-bolt, square-play, stack, style
15. true-tone, vibrance, video-2, views, vignette
16. webcam, compass-2, compass-3, compass-4, compass-5
17. construction-sign, crosshairs, crosshairs-2, crosshairs-3, crosshairs-4
18. crosshairs-5, diamond-turn-left, diamond-turn-right, directions, directions-all
19. earth, earth-cursor, earth-leaf, earth-position, flag-2
20. flag-3, flag-4, flag-5, flag-6, flag-7

### Đợt 26
1. flag-menu, hand-holding-globe, intersection, itinerary, itinerary-2
2. itinerary-3, itinerary-4, itinerary-5, kick-scooter, kick-scooter-electric
3. location, location-2, location-3, location-4, location-5
4. location-6, map-cursor, map-position, navigation, parking-sign
5. path, path-2, pin-a, pin-b, pin-route
6. pin-tack, pin-tack-2, pins, pins-2, pointer
7. pointer-circle, radar, radar-2, rerouting, road
8. route, route-closed, route-open, taxi, train
9. treasure-map, air-balloon, airbag, baby-car-seat, baby-carriage
10. bicycle-electric, car-electric, car-side, car-ventilation, charging-station
11. engine, flight-ticket, fuel-can, fuel-can-2, helicopter
12. oil-can, oil-can-drop, parking-sensor, plane, plane-2
13. plane-landing, plane-take-off, sailboat, scooter, scooter-front
14. seatbelt, ship, siren, stop-sign, windshield-cleaner
15. chart, chart-2, chart-3, chart-activity, chart-activity-2
16. chart-activity-3, chart-area, chart-area-2, chart-bar-axis-x, chart-bar-axis-y
17. chart-bar-trend-down, chart-bar-trend-up, chart-bubble, chart-candlestick, chart-candlestick-2
18. chart-circular, chart-circular-2, chart-column, chart-column-horizontal, chart-column-trend-down
19. chart-column-trend-up, chart-combo, chart-donut, chart-donut-2, chart-donut-3
20. chart-gantt, chart-histogram, chart-history, chart-line, chart-line-2

### Đợt 27
1. chart-line-dot, chart-pie, chart-pie-2, chart-pyramid, chart-radar
2. chart-scatter, chart-stacked-area, chart-stacked-bar, chart-stacked-line, chart-stock-price
3. chart-trend-down, chart-trend-up, chart-usage, circle-chart-line, circle-chart-line-2
4. circle-half-dotted-chart, circle-half-dotted-chart-2, diagram-gantt, diagram-venn, equalizer
5. equalizer-2, gantt-chart, histogram-axis-x, laptop-chart-cols, laptop-chart-line
6. laptop-chart-pie, lines-y, lines-y-2, monitor-chart-cols, monitor-chart-line
7. profile-analytics, report, roadmap-2, search-chart, square-activity-chart
8. square-chart, square-chart-2, square-chart-line, square-chart-line-2, square-chart-shared
9. window-chart-line, window-chart-line-2, area-light, bolt, brightness-decrease
10. brightness-increase, cloud-droplet, cloud-fog, cloud-hail, cloud-hail-mixed
11. eclipse, fog, hail-mixed, humidity, humidity-2
12. moon-cloud-droplet, moon-cloud-fog, moon-cloud-hail, moon-cloud-hail-mixed, moon-cloud-showers
13. moon-cloud-snow, moon-fog, moon-full, moon-stars, night-shift
14. rainbow, raindrops, showers, sleeping-time, sun-cloud-droplet
15. sun-cloud-fog, sun-cloud-hail, sun-cloud-hail-mixed, sun-cloud-showers, sun-cloud-snow
16. sun-fog, sun-haze, sunrise, sunrise-2, sunset
17. temperature, temperature-down, temperature-up, tornado, umbrella-beach
18. water-level-down, water-level-up, windsock, bookmark-list, bookmark-minus-2
19. bookmark-plus-2, bookmarks, favorite-download, heart-2, heart-2-broken
20. heart-2-half, heart-2-list, heart-half, heart-hand, heart-list

### Đợt 28
1. hearts, hearts-2, label, label-2, label-3
2. list-favs, list-favs-2, list-favs-3, list-favs-4, roadmap
3. saved-items, saved-items-2, star-2, star-grin, star-half-2
4. star-hand, star-list, star-sparkle-2, star-trail, star-upgrade
5. star-worried, stars, stars-2, tag-2, tag-3
6. tags, abstract-dots, add-item, ai-loading, align-2-bottom
7. align-2-distribute-horizontal, align-2-distribute-vertical, align-2-horizontal, align-2-left, align-2-right
8. align-2-top, align-2-vertical, align-3-bottom, align-3-horizontal, align-3-left
9. align-3-right, align-3-top, align-3-vertical, align-bottom, align-distribute-horizontal
10. align-distribute-vertical, align-horizontal, align-left, align-right, align-tidy-up
11. align-top, align-vertical, angle, angle-dotted, animation-bounce
12. animation-fast, animation-obj, animation-repeat, app-store, applications
13. arrows-to-line-y-2, binary, book-wrench, boolean-exclude, boolean-flatten
14. boolean-intersect, boolean-subtract, boolean-union, brackets-curly, brackets-square
15. branch-split, brush, bucket, bucket-2, bucket-paint
16. bucket-paint-2, bullseye, button, button-cursor, card-sparkle
17. cards, circle-cross, circle-sparkle, circles-2, circles-3
18. circles-4, circles-6, clone-dashed-3, cloud-code, code
19. code-2, code-3, code-action, code-branch, code-commit
20. code-compare, code-editor, code-fork, code-merge, code-pull-request

### Đợt 29
1. code-pull-request-closed, code-square, color-palette, color-palette-2, command
2. conditional-code, conditional-logic, connections, connections-2, connections-3
3. console, corner-radius, cover, creative-commons, crop
4. cursor-default, cursor-rays, cursor-ripple, database, database-export
5. delete-left, delete-right, dependency-link, design-file, design-file-edit
6. design-file-import, design-file-send, design-file-shared, draw-finger, dropdown-list
7. dropdown-list-2, dropdown-menu, dropdown-select, ease-in, ease-in-out
8. ease-out, edit-circle, edit-easing, edit-polygon, edit-square
9. edit-triangle, eye-closed, eye-dropper, eye-open, flip-horizontal
10. flip-horizontal-2, flip-vertical, flip-vertical-2, frame, frame-2
11. fx-blur, gap, gap-x, gap-y, gradient
12. grid-system, hand, hexadecagon, hexagons, hotspot
13. hotspot-off, inward-flow, lasso, layer-replace, layers
14. layers-2, layers-3, layers-stacked, logo, magic-wand
15. magnet, mask-circle, mask-rect, material, material-2
16. measure, mirror-obj, mirror-obj-x, mirror-obj-x-dotted, mirror-obj-y
17. mirror-obj-y-dotted, motion-along-path, mouse-2, mouse-cable, mouse-scroll
18. mouse-scroll-down, navigation-horizontal, navigation-vertical, number-input, obj-increase-size-x
19. obj-increase-size-y, obj-reduce-size-x, obj-reduce-size-y, objs-group, objs-ungroup
20. outward-flow, paint-roller, palette, patch, patches

### Đợt 30
1. photo-editor, pop, portal-sparkle, postage-stamp, priority-high
2. priority-highest, priority-low, priority-lowest, priority-normal, prototype
3. reposition, rings, ruler-cursor, select, select-area
4. select-area-2, select-new, select-obj, shadow, shadow-2
5. shadow-3, shape-circle, shape-custom, shape-line, shape-polygon
6. shape-rectangle, shape-square, shape-triangle, shapes, shapes-2
7. sitemap, sitemap-2, sitemap-3, sitemap-4, sitemap-5
8. size, slice, sparkle-2, sparkle-4, spiral
9. split-obj-x, split-obj-y, spray-can, square-brackets-curly, square-circle
10. square-circle-group, square-code, square-command, square-dashed-content, square-dashed-cursor
11. square-dashed-plus-2, square-minus-2, square-nut, square-paintbrush, square-path
12. square-plus-2, square-pointer, square-sparkle, square-terminal, square-wand-sparkle
13. squares-connected, stack-perspective, stack-perspective-2, stack-perspective-3, stamp
14. sticker, sticker-square, storage, stroke-butt-cap, stroke-projecting-cap
15. stroke-round-cap, task-debug, terminal, texture, texture-2
16. timeline-vertical, tool-mesh, touch-click, touch-click-2, transform
17. ui-card, vector, view-all, view-all-2, wand-sparkle
18. webhook, window, window-2, window-code, window-code-2
19. window-layout, window-paintbrush, window-pointer, workflow-denied, atom
20. atom-2, award, award-2, award-certificate, award-plaque

### Đợt 31
1. backpack, backpack-2, backpack-3, backpack-4, backpack-5
2. book, book-2, book-open-2, book-open-3, book-open-4
3. book-open-5, bookmarked-book, bookmarked-book-2, books, books-2
4. bus, calculator, calculator-2, division, dna
5. draw-compass, draw-compass-2, equal-greater-than, equal-less-than, equals
6. flask, graduation-cap, greater-than, hand-book-open, less-than
7. math-function, microscope, molecule, not-equal, notebook
8. notepad, paintbrush, palette-2, pen-3, pencil-2
9. pendulum, planet, reading, ruler, ruler-pen-2
10. ruler-triangle, school, scroll, scroll-text, student
11. telescope, ambulance, brain, footsteps, mars
12. medical-mask, medicine, smoking, sneeze, syringe
13. venus, virus, apple, bike-delivery, bottle
14. bottle-champagne, bottle-water, bottle-wine, bowl-food, burger
15. burger-2, cake, candy, champagne-glasses, chef-hat
16. coffee, cookie, cup-togo, cutlery-slash, diet
17. diet-calendar, drink-slash, egg, eggs, food-delivery-bag
18. food-delivery-box, food-delivery-time, food-order, food-scale, fork
19. glass, glass-juice, hot-drink, knife-fork, knife-spoon
20. mortar-pestle, mug-2, orange, person-delivery, pizza

### Đợt 32
1. pizza-cutter, pizza-slice, pizza-slice-2, restaurant-menu, scooter-delivery
2. spoon, wine-glass, balloon-2, balloons-heart, bow
3. candle, egg-decorated, ferris-wheel, hat-santa, magic-hat
4. magic-rabbit, orbit-sparkle, xmas-decoration, xmas-decorations, love-card
5. love-card-open, flick-right, hand-check-2, hand-holding-medicine, hand-pointer
6. hands-heart, press, shaka-hand, bamboo, birdhouse
7. bug, butterfly, cat, clover, dog
8. dog-2, feather, feather-2, fire, flame-2
9. flower, flower-lotus, horse-head, leaf, light-spark
10. light-spark-2, mouse, paw, plant, rabbit
11. seedling, shark-water, shovel, snail, spider
12. spider-web, tree, tree-2, tree-3, tree-palm
13. trees, unicorn-head, water-surface, water-wave, ball-baseball
14. ball-basket, ball-basket-2, ball-bowling, ball-golf, ball-pool-8
15. ball-rugby, ball-soccer, ball-tennis, ball-volleyball, baseball-cap
16. bicep, bicycle, bicycle-2, boxing-glove, clock-time
17. crown, diet-apple, dumbbell, fan, fire-flame
18. flag-checkered, flip-up-helmet, golf-flag, gym-bag, hiking
19. medal, parachute, person-biking, person-jumping-rope, person-walking
20. ranking, shirt-sport, shoe-sneakers, skateboarding, soccer-goal

### Đợt 33
1. soccer-goal-2, soccer-pitch, stadium, steering-wheel, still-rings
2. strategy, suitcase-medical, target, ticket, ticket-2
3. ticket-3, ticket-4, towel, trophy, user-substitution
4. video-replay, weight, weight-scale, yoga, yoga-mat
5. ball-eating-dots, bomb, bomb-2, chess, chess-king
6. chess-knight, crown-2, diamond-sparkle, dice, dice-1
7. dice-2, dice-3, dice-4, dice-5, dice-6
8. game-console-handheld, gamepad, gamepad-2, gamepad-3, gamepad-4
9. gamepad-5, gamepad-6, gamepad-buttons, gaming-blocks, gaming-buttons
10. gem, gold-bars, helmet, jewel, joystick
11. joystick-2, military-medal, pinwheel, potion, puzzle-piece
12. sack, sack-coins, sack-dollar, spaceship, suit-clubs
13. suit-diamonds, suit-hearts, suit-spades, sword, theatre-mask
14. theatre-mask-2, treasure-chest, ufo, baby-clothes, bag
15. bathrobe, belt, boot, bow-tie, bra
16. clothes-hanger, comb, cosmetic-jar, do-not-wash, dress
17. dress-shoes, eyelash, flip-flops, glasses, glasses-2
18. hair-dryer, hat-beanie, high-heels-shoes, iron, iron-do-not
19. lips, lipstick, machine-wash, makeup-brush, makeup-cream
20. mustache, nail, perfume, ring, rings-2

### Đợt 34
1. scarf, scissors-comb, slippers, socks, sunglasses
2. t-shirt, trousers, underwear, collision, exploding-head
3. face-angry, face-check, face-crossed-out-eyes, face-disappointed, face-edit
4. face-enraged, face-evil, face-expression, face-grin, face-grin-2
5. face-grin-closed-eyes, face-grin-upside-down, face-grin-wink, face-kiss, face-kiss-heart-eyes
6. face-laughing, face-laughing-2, face-loss-for-words, face-melting, face-mustache
7. face-nauseated, face-nerd, face-nerd-smile, face-neutral, face-pouting
8. face-sad, face-sad-2, face-singing, face-sleeping, face-smile
9. face-smile-2, face-smile-closed-eyes, face-smile-upside-down, face-smile-wink, face-speechless-sweat
10. face-sun, face-surprise, face-tongue-closed-eyes, face-tongue-wink, face-woozy
11. face-worried, face-worried-2, face-xmark, fireworks, folder-grin
12. folder-worried, ghost, ghost-enraged, ghost-grin, ghost-singing
13. ghost-worried, hand-2, hand-3, hand-holding-heart, hand-wave-2
14. heart-hands, heart-handshake, jack-o-lantern, joined-hands, msg-pen-grin
15. msg-sleep, msg-smile-2, party, pile-of-poo, profiles
16. profiles-2, rock-on, skull, sticker-smile, thumbs-down
17. thumbs-up-down, accessibility, audio-description, closed-captions, deaf
18. dog-leash, ear, ear-sound, escalator-down, escalator-up
19. eye-dashed, eye-sensor, person-cane, person-wheelchair, screen-reader
20. screen-reader-2, subtitles, subtitles-2, tty, view-minus-sign

### Đợt 35
1. view-plus-sign, voice-caption, voice-user, arrow-rotate, augmented-reality
2. augmented-reality-2, axis, axis-2, axis-dotted-x, axis-dotted-y
3. axis-dotted-z, axis-x, axis-y, axis-z, cube
4. cube-2, cube-axis, cube-floor, cube-transparent, cubes
5. cubes-2, cylinder, framework, ground-plane-detection, hand-cube
6. hand-pointing-cube, head-front-vr-headset, head-side-vr-headset, hexagon, hexagon-sparkle-2
7. icosahedron, image-depth, immersive-slider, isolated-cube, obj-3d-back
8. obj-3d-front, panorama, panorama-image, pyramid, rotate-cube
9. rotation-360, rotation-360-2, scan-cube, space-3d, spatial
10. sphere, sphere-2, stage, transform-3d, user-panorama-view
11. virtual-space, vr-controller, vr-headset, vr-headset-2, vr-headset-3
12. vr-headset-4, vr-headset-signal, progress-segments-1-of-4, progress-segments-2-of-4, progress-segments-3-of-4
13. minus, pen
