PASSED
App Shell, any foot row with an action: while the pointer is on the button, or it has keyboard focus, the row's label and icon dim. One rule in the piece (src/components/ui/app-shell.tsx), nothing in the demo.
How: opacity 50 percent. The theme has no dimmed or disabled text token, only the quiet grey (--muted-foreground) the row already uses.
Eases on opacity over 150 (--duration-quick, even curve); reduced motion has no transition, so it is instant. Touch screens do not dim on a tap, only pointers that can hover.
Day: at rest #696968 opacity 1; pointer on the row 1 (unchanged, the gliding hover still shows); pointer on the button 0.5; pointer gone 1; keyboard focus on the button 0.5.
Night: at rest #adadac opacity 1; pointer on the row 1; pointer on the button 0.5; pointer gone 1; keyboard focus on the button 0.5.
The button keeps full opacity and its own 30b hover (#f5f5f4 Day, #2b2b2b Night).
Checks: npm run check:merge -- 3400 on a cleared .next: all clean, 88 shots match their baselines, none moved. Full output in screenshots/batch30c/measure.txt.
Shots: screenshots/batch30c/shots/foot-rest-day.png, foot-button-hover-day.png, foot-button-hover-night.png.
Look at: http://localhost:3400/library/app-shell#foot
