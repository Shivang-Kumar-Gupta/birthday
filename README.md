# 🎉 Interactive Birthday Surprise Website

An exact replica of the interactive birthday surprise website shown in the video (inspired by the KoiKoi surprise experience created for Jyoti).

---

## ✨ Features Included

1. **Cover / Splash Screen ("Unwrap it ✨")**:
   - 3D red gift box with golden ribbon, bow, and animated sparkles.
   - Text: `"A SURPRISE FOR Jyoti"`, `"Vihaan made this — just for you"`.
   - Pill button with shimmer: `"Unwrap it ✨"`.
   - Sound notice: `🔔 Sound on for the full magic`.

2. **Stage 1: Cupid Bow & Arrow Target ("Your birthday surprise starts here")**:
   - Interactive pull-back bow and arrow with dynamic string stretching.
   - Realistic tension sound rising as you pull back.
   - Releases and shoots up into the pulsating 3D heart target!
   - Heart explodes with a burst of mini hearts and sparkles.

3. **Stage 2: Celebratory Announcement ("It's your birthday! Yay!!! 🎉")**:
   - Vibrant magenta screen with big festive typography.
   - Dual corner confetti canons shooting celebratory confetti across the screen!
   - Party popper sound effect. Tap anywhere to continue.

4. **Stage 3: Blooming Rose Bouquet Greeting**:
   - Left side: `"it's officially your day"`, `"Happy Birthday, Jyoti"`, `"and somehow, you are 25 already ✨"`.
   - Right side: Beautiful ceramic vase with blooming red roses unfurling their petals.
   - Drifting rose petals floating softly down the screen.

5. **Stage 4: Interactive Multi-Tier Birthday Cake ("Cake first. Obviously. 🎂")**:
   - `"Tap anywhere & make a wish 🕯️"`.
   - **Tap 1**: Bottom tier drops in with a squishy bounce + thud sound.
   - **Tap 2**: Middle tier drops with dripping pink frosting.
   - **Tap 3**: Top tier drops, candle ignites with a realistic glowing flame, and magic fairy chime plays!
   - Prompt transforms into golden script: `"Wish sent ✨"`.

6. **Stage 5: Balloon Popping ("Pop the balloons 🎈")**:
   - 3 shiny floating 3D helium balloons (Purple, Electric Blue, Bright Yellow) bobbing gently with golden strings.
   - Tapping each balloon pops it with an authentic acoustic burst + colorful confetti!
   - Reveals each reason card one by one:
     - **Reason 1**: *You make ordinary plans feel like something worth looking forward to*
     - **Reason 2**: *You notice the small things I don't think you're paying attention to*
     - **Reason 3**: *You call me out when I need it, and I actually appreciate it*
   - Once all 3 pop: Subtitle updates to `"3 reasons are waiting inside. You found every one ✨"`, golden script `"Still nowhere near all the reasons ✨"` appears, and `"Keep going ✨"` button unlocks!

7. **Stage 6: Polaroid Memories Carousel ("Remember these? 🎞️")**:
   - Warm glowing fairy lights string garland draped across the top.
   - 4 authentic Polaroid photo cards with washi tape, white borders, and handwriting captions:
     1. Photo 1: *"Be happy always"*
     2. Photo 2: *"God bless you"*
     3. Photo 3: *"Happy birthday to you baby"*
     4. Photo 4: *"I love you"*
   - Swipe gestures (touch or mouse drag), next/previous arrow navigation, and pagination pill dots!

8. **Stage 7: Sealed Wax Envelope ("Before this ends, Jyoti ...")**:
   - Warm golden-yellow envelope with an embossed red wax seal monogram (`"V"`).
   - Prompt: `"Open when you are ready ✉️"`.
   - Clicking breaks the seal with a crisp wax crack, flips the top flap open 180°, and slides out the letter!

9. **Stage 8: Handwritten Letter Card**:
   - Typewriter animation typing the heartfelt message line by line:
     > *"Dear Jyoti,*  
     > *I was going to write something short and cute, but honestly there's too much I actually want to say — starting with how you make even boring days feel worth showing up for...*  
     >  
     > *All my love,*  
     > *— Vihaan"*
   - Golden wax seal emblem on bottom right.

10. **Stage 9: Grand Birthday Finale Celebration**:
    - Spectacular continuous fireworks and confetti cannons!
    - Big glowing title: `"HAPPY BIRTHDAY JYOTI! 💖🎂"`
    - Interactive **"Send Birthday Love 💖"** button: Tap to shower the screen with floating hearts!
    - **"Replay Surprise ↻"** button to replay anytime.

11. **Music & Audio Engine**:
    - Synthesizes a soothing music-box rendition of *"Happy Birthday"* using the Web Audio API (no external MP3 downloads required, 100% reliable offline).
    - Authentic sound effects for arrow tension, release, heart hit, party popper, cake drops, candle ignite, balloon pops, card swipe, wax break, typewriter typing, and heart chime!
    - Top-right sound toggle to mute/unmute anytime.

---

## 🚀 How to Run the Website

### Option 1: Direct File Opening
Double-click `index.html` in `d:\shivang\jyoti\birthday\` to open it directly in Google Chrome, Microsoft Edge, or any modern web browser.

### Option 2: Local Web Server (For sharing on mobile / Wi-Fi)
Open PowerShell in `d:\shivang\jyoti\birthday\` and run:
```powershell
python -m http.server 3000
```
Then open `http://localhost:3000` on your computer, or `http://<your-computer-ip>:3000` on your friend's phone connected to the same Wi-Fi!

---

## 🎨 Easy Customization

You can customize the names, age, and sender in two ways:

### 1. Via URL Parameters (No code editing needed!)
Simply append parameters to the URL:
- `?name=Jyoti&sender=Shivang&age=25`
- Example: `http://localhost:3000/?name=Priya&sender=Rahul&age=23`

### 2. In `script.js`
Open `script.js` and edit the `config` object at the top:
```javascript
const config = {
  recipientName: 'Jyoti',
  senderName: 'Shivang', // or 'Vihaan'
  recipientAge: 25,
  reasons: [
    'You make ordinary plans feel like something worth looking forward to',
    "You notice the small things I don't think you're paying attention to",
    'You call me out when I need it, and I actually appreciate it'
  ],
  letterP1: "I was going to write something short and cute...",
  polaroids: [ ... ]
};
```

### 3. Replacing Photos
The 4 Polaroid photos are located in `assets/photos/`:
- `photo1.jpg`
- `photo2.jpg`
- `photo3.jpg`
- `photo4.jpg`

Simply replace these files with your own friend's photos (keeping the same filenames or updating `script.js`).
