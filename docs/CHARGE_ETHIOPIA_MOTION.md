# Charge Ethiopia visual and motion system

## Direction
A premium electric-mobility interface: deep petrol navy, mineral white, restrained lime energy accents and warm amber occupancy warnings. Use lime only for positive/available/active states, amber for busy/attention, and muted grey for offline.

## Motion language
- Hero: layered perspective cards, subtle orbit/ambient glow and slow parallax-like CSS float. No continuous high-amplitude movement.
- Status: short opacity/pulse transitions; always pair color with text.
- Bay cards: 160–220ms hover lift and border transition.
- Dialogs: fade and small vertical entrance, with focus management and Escape support in the production implementation.
- Dashboard charts: one-time 800–1200ms entrance; never animate live values in a way that implies real telemetry.
- Respect `prefers-reduced-motion: reduce` and disable decorative loops for those users.

## 3D note
Current 3D feel is created with CSS perspective, layered transforms, depth shadows and orbital elements. It is intentionally lightweight and does not require WebGL or a large 3D engine. A true interactive 3D charger/vehicle model can be added later with licensed GLB assets and @react-three/fiber if there is a clear product use case.
