# Visual Identity: "React Email Cyber-Dark"

## Core Palette (Tailwind)
- **Background:** `bg-[#030303]` (Deep black)
- **Surface/Cards:** `bg-[#0a0a0a]` with `border-[#1f1f1f]`
- **Primary Accent:** `text-[#00e5ff]` / `bg-[#00e5ff]` (Neon Cyan)
- **Secondary Text:** `text-[#888888]`
- **Gradients:** `bg-gradient-to-b from-white to-[#888888]` (For headings)

## Typography
- **Headings:** Inter (Bold), tracking-tighter, gradient text.
- **Code/Data:** JetBrains Mono or Fira Code for that "developer" aesthetic.

## Component Design (The "React Email" Look)
- **Cards:** Use `rounded-xl`, `border`, and a very subtle `bg-zinc-900/50` hover effect.
- **Buttons:** - Primary: `bg-white text-black rounded-md hover:bg-zinc-200 transition-all`.
  - Secondary: `bg-transparent border border-[#1f1f1f] text-white hover:bg-[#111111]`.
- **Inputs:** `bg-black border-[#1f1f1f] focus:border-[#00e5ff] focus:ring-1 focus:ring-[#00e5ff] rounded-md`.

## Layout Structure
- **Container:** `max-w-6xl mx-auto px-6`.
- **Spacing:** High "breathability" (lots of `py-24` and `gap-12`).
- **Dividers:** Use `h-[1px] bg-gradient-to-r from-transparent via-[#1f1f1f] to-transparent`.