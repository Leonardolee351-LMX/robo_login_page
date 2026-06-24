import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import journeyVideo from "../assets/journey-loop.mp4";
import loginVideo from "../assets/login-loop.mp4";
import brandIcon from "../../icon.png";
import loadingGif from "../../status_animate/loading.gif";
import congratsGif from "../../status_animate/congrats.gif";

// ─── shared style shorthand ───────────────────────────────────────────────────
const IS: React.CSSProperties = {
  fontFamily: "var(--font-body)",
  // fontVariationSettings: '"wdth" 100',
};

const TITLE_STYLE: React.CSSProperties = {
  fontFamily: "var(--font-title)",
  fontStyle: "italic",
};

// ════════════════════════════════════════════════════════════════════════════════
// REAL VIDEO BACKGROUND
// ════════════════════════════════════════════════════════════════════════════════
function VideoBg({
  src,
  opacity = 0.6,
  overlay,
}: {
  src: string;
  opacity?: number;
  overlay?: React.ReactNode;
}) {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <div style={{ position:"absolute", inset:0, background:"var(--background)" }} />
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        src={src}
        style={{
          position:"absolute",
          inset:0,
          width:"100%",
          height:"100%",
          objectFit:"cover",
          opacity
        }}
      />
      {overlay}
      <div
        style={{
          position:"absolute",
          inset:0,
          background:"linear-gradient(180deg, rgba(102,102,102,0.20) 67%, rgba(0,0,0,0.20) 100%)"
        }}
      />

      <div
        style={{
          position:"absolute",
          bottom:0,
          left:0,
          right:0,
          height:"27%",
          background:"linear-gradient(180deg, rgba(0,0,0,0) 2%, rgba(0,0,0,0.20) 57%, rgba(0,0,0,0.28) 100%)"
        }}
      />
      <div
        style={{
          position:"absolute",
          bottom:0,
          left:0,
          right:0,
          height:"41%",
          background:"linear-gradient(180deg, rgba(0,0,0,0) 2%, rgba(0,0,0,0.52) 57%, rgba(0,0,0,1) 100%)"
        }}
      />
    </div>
  );
}

function GlassOverlayFullSubtle() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity: 0.01, // Reduced opacity for subtle atmosphere
        background:
          "linear-gradient(140deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 55%, rgba(255,255,255,0.2) 100%), radial-gradient(140% 160% at 70% 0%, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 62%), radial-gradient(140% 160% at 30% 100%, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 60%)",
        backdropFilter: "blur(5px) saturate(1.05)", // Reduced blur and saturation
        WebkitBackdropFilter: "blur(5px) saturate(1.05)",
      }}
    />
  );
}

function GlassOverlayBottomFade() {
  return (
    <>
      <div
        style={{
          position:"absolute",
          left:0,
          right:0,
          bottom:0,
          height:"29%",
          pointerEvents:"none",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.01) 58%, rgba(255,255,255,0.03) 100%), radial-gradient(105% 135% at 50% 100%, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0) 76%)",
          backdropFilter:"blur(5px) saturate(1.04)",
          WebkitBackdropFilter:"blur(5px) saturate(1.04)",
        }}
      />
    </>
  );
}

function LoadingOverlay({
  state,
}: {
  state: "idle" | "loading" | "success";
}) {
  const visible = state !== "idle";
  const asset = state === "success" ? congratsGif : loadingGif;
  const frameSize = 90;
  const cardSize = 122;
  const label = state === "success" ? "Success" : "Loading...";
  const burstAngles = Array.from({ length: 12 }, (_, index) => index * 30);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          style={{
            position:"absolute",
            inset:0,
            zIndex:200,
            background:"rgba(0,0,0,0.24)",
            backdropFilter:"blur(6px)",
            WebkitBackdropFilter:"blur(6px)",
            display:"flex",
            alignItems:"center",
            justifyContent:"center"
          }}
        >
          {state === "success" && (
            <div
              style={{
                position:"absolute",
                left:"50%",
                top:"50%",
                width:cardSize,
                height:cardSize,
                transform:"translate(-50%, -50%)",
                pointerEvents:"none",
                zIndex:210,
                overflow:"visible",
              }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.86 }}
                animate={{ opacity: [0, 1, 0], scale: [0.86, 1.14, 1.22] }}
                transition={{ duration: 1.02, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position:"absolute",
                  inset:-80,
                  borderRadius:999,
                  background:"radial-gradient(closest-side, rgba(157,255,77,0.22) 0%, rgba(157,255,77,0.12) 28%, rgba(157,255,77,0.06) 42%, rgba(157,255,77,0) 72%)",
                  filter:"blur(2px)",
                }}
              />
              {burstAngles.map((angle) => (
                <motion.span
                  key={angle}
                  initial={{ opacity: 0, scaleY: 0.14, scaleX: 0.92 }}
                  animate={{ opacity: [0, 1, 0], scaleY: [0.14, 1, 1.08], scaleX: [0.92, 1, 1] }}
                  transition={{ duration: 0.96, delay: angle / 4800, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    position:"absolute",
                    left:"50%",
                    top:"50%",
                    width:2,
                    height:150,
                    marginLeft:-1,
                    marginTop:-150,
                    borderRadius:999,
                    transformOrigin:"50% 100%",
                    rotate:`${angle}deg`,
                    background:"linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(157,255,77,0.96) 34%, rgba(157,255,77,0.22) 74%, rgba(157,255,77,0) 100%)",
                    boxShadow:"0 0 22px rgba(157,255,77,0.42)",
                  }}
                />
              ))}
            </div>
          )}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type:"spring", stiffness:320, damping:28 }}
            style={{
              position:"relative",
              width: cardSize,
              height: cardSize,
              borderRadius:24,
              background:"rgba(8,8,8,0.88)",
              border:"0.5px solid rgba(255,255,255,0.16)",
              boxShadow:"inset 0 0.5px 0 rgba(255,255,255,0.22), 0 10px 36px rgba(0,0,0,0.28)",
              display:"flex",
              flexDirection:"column",
              alignItems:"center",
              justifyContent:"center",
              overflow:"hidden",
              gap:8,
              padding:"10px 10px 12px"
            }}
          >
            <div
              style={{
                position:"absolute",
                inset:0,
                borderRadius:24,
                overflow:"hidden",
                pointerEvents:"none",
              }}
            >
              {state === "loading" && (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
                    style={{
                      position:"absolute",
                      inset:-36,
                      borderRadius:60,
                      background:"conic-gradient(from 0deg, rgba(157,255,77,0) 0deg, rgba(157,255,77,0) 296deg, rgba(157,255,77,0.16) 318deg, rgba(157,255,77,0.95) 336deg, rgba(255,255,255,0.92) 346deg, rgba(157,255,77,0.26) 354deg, rgba(157,255,77,0) 360deg)",
                      filter:"drop-shadow(0 0 16px rgba(157,255,77,0.28))",
                    }}
                  />
                  <div
                    style={{
                      position:"absolute",
                      inset:2,
                      borderRadius:22,
                      background:"rgba(8,8,8,0.88)",
                    }}
                  />
                </>
              )}

              {state === "success" && (
                <>
                  {burstAngles.map((angle) => (
                    <motion.span
                      key={angle}
                      initial={{ opacity: 0, scaleY: 0.16, scaleX: 0.92 }}
                      animate={{ opacity: [0, 1, 0], scaleY: [0.16, 1, 1.08], scaleX: [0.92, 1, 1] }}
                      transition={{ duration: 0.74, delay: angle / 3600, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        position:"absolute",
                        left:"50%",
                        top:"50%",
                        width:2,
                        height:80,
                        marginLeft:-1,
                        marginTop:-80,
                        borderRadius:999,
                        transformOrigin:"50% 100%",
                        rotate:`${angle}deg`,
                        background:"linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(157,255,77,0.95) 36%, rgba(157,255,77,0.18) 76%, rgba(157,255,77,0) 100%)",
                        boxShadow:"0 0 14px rgba(157,255,77,0.35)",
                      }}
                    />
                  ))}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.84 }}
                    animate={{ opacity: [0, 1, 0], scale: [0.84, 1.08, 1.14] }}
                    transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1], delay: 0.04 }}
                    style={{
                      position:"absolute",
                      inset:1,
                      borderRadius:23,
                      border:"2px solid rgba(157,255,77,0.34)",
                      boxShadow:"0 0 22px rgba(157,255,77,0.22)",
                    }}
                  />
                  <div
                    style={{
                      position:"absolute",
                      inset:2,
                      borderRadius:22,
                      background:"rgba(8,8,8,0.88)",
                    }}
                  />
                </>
              )}
            </div>

            <div
              style={{
                position:"relative",
                zIndex:2,
                display:"flex",
                flexDirection:"column",
                alignItems:"center",
                justifyContent:"center",
                gap:8,
                width:"100%",
                height:"100%",
              }}
            >
              <div
                style={{
                  width: frameSize,
                  height: frameSize,
                  borderRadius:18,
                  background:"rgba(8,8,8,0.88)",
                  display:"flex",
                  alignItems:"center",
                  justifyContent:"center",
                  overflow:"hidden",
                }}
              >
                <img
                  src={asset}
                  alt={state === "success" ? "Verification successful" : "Loading"}
                  style={{
                    width: frameSize,
                    height: frameSize,
                    objectFit:"contain",
                    display:"block",
                    opacity:0.74,
                    filter:"drop-shadow(0 0 14px rgba(157,255,77,0.07))"
                  }}
                />
              </div>
              <p
                style={{
                  ...IS,
                  margin:0,
                  color:"var(--accent-green)",
                  fontSize:12,
                  letterSpacing:"0.04em",
                  fontWeight:500,
                  lineHeight:1,
                  textShadow:"0 0 10px var(--accent-green-shadow)",
                }}
              >
                {label}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function BlackTransition({
  phase,
}: {
  phase: "idle" | "fadeIn" | "hold" | "fadeOut";
}) {
  return (
    <motion.div
      animate={{ opacity: phase === "idle" || phase === "fadeOut" ? 0 : 1 }}
      transition={{
        duration: phase === "fadeOut" ? 1.12 : 0.76,
        ease: phase === "fadeOut" ? [0.22, 1, 0.36, 1] : [0.36, 0, 0.18, 1],
      }}
      style={{
        position:"absolute",
        inset:0,
        zIndex:190,
        pointerEvents:"none",
        background:"#000000",
      }}
    />
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// LOGO MARK
// ════════════════════════════════════════════════════════════════════════════════
function LogoMark({ size = "lg" }: { size?: "sm" | "lg" }) {
  const width = size === "lg" ? 160 : 100;
  return (
    <img
      src={brandIcon}
      alt="Light Robotics"
      style={{ display:"block", width: size === "lg" ? 160 : 100, height:"auto" }} // Reduced size
    />
  );
}

function BrandBlock() {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
      <LogoMark size="lg" />
    </div>
  );
}

const SLOGAN_TEXT = "Light Intelligence. Embodied Reality.";

const SLOGAN_STYLE: React.CSSProperties = {
  ...IS,
  color:"rgba(255,255,255,0.68)",
  fontSize:16,
  fontWeight:300,
  letterSpacing:"0.04em",
  lineHeight:1.5,
  textAlign:"center",
  margin:0,
  whiteSpace:"pre-line",
};

function MiniBrand() {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6, flexShrink:0 }}>
      <LogoMark size="sm" />
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// FINGERPRINT SVG — realistic whorl ridge pattern
// ════════════════════════════════════════════════════════════════════════════════
function FingerprintIcon({ color = "var(--accent-green)", size = 64 }: { color?: string; size?: number }) {
  // Concentric loop ridges with slight asymmetry + arch break at top to mimic real print
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" style={{ display:"block" }}>
      {/* core dot */}
      <circle cx="32" cy="32" r="1.5" fill={color} />
      {/* ridge 1 */}
      <path d="M32 25 C36 25, 40 28.5, 40 32 C40 35.5, 36 39, 32 39 C28 39, 24 35.5, 24 32 C24 28.5, 28 25, 32 25"
        stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* ridge 2 */}
      <path d="M32 19 C40 19, 47 25, 47 32 C47 39, 40 45, 32 45 C24 45, 17 39, 17 32 C17 25, 24 19, 32 19"
        stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* ridge 3 — breaks at top to simulate loop arch */}
      <path d="M26 14.5 C28.5 13, 30.5 12.5, 32 12.5 C39.5 12.5, 53 19, 53 32 C53 43, 44 51, 32 51 C20 51, 11 43, 11 32 C11 22, 18 15, 26 14.5"
        stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* ridge 4 */}
      <path d="M20 9.5 C23.5 7.5, 27.5 6.5, 32 6.5 C46 6.5, 58 18, 58 32 C58 46, 46 58, 32 58 C18 58, 6 46, 6 32 C6 20, 12 11, 20 9.5"
        stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* ridge 5 — partial arch, breaks on left */}
      <path d="M32 3 C47.5 3, 62 16, 62 32 C62 48, 48.5 61, 32 61"
        stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M32 3 C16.5 3, 2 16, 2 32 C2 44.5, 9 55, 20 59.5"
        stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* inner detail lines for texture */}
      <path d="M32 29 C33.2 29, 34 30.4, 34 32 C34 33.6, 33.2 35, 32 35 C30.8 35, 30 33.6, 30 32"
        stroke={color} strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// COUNTRY CODE SELECTOR
// ════════════════════════════════════════════════════════════════════════════════
const COUNTRIES = [
  { code: "+86",  flag: "🇨🇳", name: "China" },
  { code: "+852", flag: "🇭🇰", name: "Hong Kong" },
  { code: "+853", flag: "🇲🇴", name: "Macau" },
  { code: "+1",   flag: "🇺🇸", name: "United States" },
  { code: "+44",  flag: "🇬🇧", name: "United Kingdom" },
  { code: "+81",  flag: "🇯🇵", name: "Japan" },
  { code: "+65",  flag: "🇸🇬", name: "Singapore" },
  { code: "+82",  flag: "🇰🇷", name: "South Korea" },
  { code: "+61",  flag: "🇦🇺", name: "Australia" },
  { code: "+49",  flag: "🇩🇪", name: "Germany" },
];

function CountrySheet({
  selected, onSelect, onClose,
}: {
  selected: string;
  onSelect: (code: string) => void;
  onClose: () => void;
}) {
  return (
    // backdrop
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={onClose}
        style={{
          position:"absolute", inset:0, zIndex:100,
          background:"rgba(0,0,0,0.6)", backdropFilter:"blur(4px)",
          display:"flex", alignItems:"flex-end",
        }}
      >
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type:"spring", stiffness:320, damping:34 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            width:"100%",
            background:"#181818",
            borderRadius:"20px 20px 0 0",
            border:"0.5px solid rgba(255,255,255,0.1)",
            overflow:"hidden",
          }}
        >
          {/* handle */}
          <div style={{ display:"flex", justifyContent:"center", padding:"12px 0 4px" }}>
            <div style={{ width:36, height:4, borderRadius:2, background:"rgba(255,255,255,0.25)" }} />
          </div>
          {/* title */}
          <p style={{ ...IS, color:"rgba(255,255,255,0.5)", fontSize:12, textAlign:"center", margin:"0 0 12px" }}>
            Select Country Code
          </p>
          {/* list */}
          <div style={{ maxHeight:360, overflowY:"auto", padding:"0 20px 24px" }}>
            {COUNTRIES.map((c) => (
              <button
                key={c.code}
                onClick={() => { onSelect(c.code); onClose(); }}
                style={{
                  width:"100%", display:"flex", alignItems:"center", gap:14,
                  padding:"14px 16px", borderRadius:12, marginBottom:4,
                  background: selected === c.code ? "var(--primary-translucent-bg)" : "transparent",
                  border: selected === c.code ? "0.5px solid var(--primary-translucent-border)" : "0.5px solid transparent",
                  cursor:"pointer", transition:"background 0.15s",
                }}
              >
                <span style={{ fontSize:24, lineHeight:1 }}>{c.flag}</span>
                <span style={{ ...IS, color:"#fff", fontSize:15, flex:1, textAlign:"left" }}>{c.name}</span>
                <span style={{ ...IS, color: selected === c.code ? "var(--primary)" : "rgba(255,255,255,0.5)", fontSize:15, fontWeight:600 }}>
                  {c.code}
                </span>
              </button>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// PHONE INPUT with country selector
// ════════════════════════════════════════════════════════════════════════════════
function PhoneInput({
  value, onChange, countryCode, onCountryCode,
}: {
  value: string;
  onChange: (v: string) => void;
  countryCode: string;
  onCountryCode: (c: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div style={{ display:"flex", gap:10, alignItems:"center", width:"100%" }}>
        {/* country code button */}
        <button
          onClick={() => setOpen(true)}
          style={{
            flexShrink:0,
            background:"var(--card)", // Use card background
            backdropFilter:"blur(8px) saturate(1.1)", // Reduced blur and saturation
            WebkitBackdropFilter:"blur(8px) saturate(1.1)",
            border:"0.5px solid var(--border)", // Use theme border
            boxShadow:"inset 0 0.5px 0 rgba(255,255,255,0.08), 0 1px 2px rgba(0,0,0,0.1)", // Softer shadow
            borderRadius:999,
            padding:"12px 14px",
            display:"flex", alignItems:"center", gap:5,
            cursor:"pointer",
          }}
        >
          <span style={{ ...IS, color:"#fff", fontSize:15, whiteSpace:"nowrap" }}>{countryCode}</span>
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path d="M1 1L5 5L9 1" stroke="rgba(255,255,255,0.6)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* phone number field */}
        <div style={{
          flex:1,
          background:"var(--card)", // Use card background
          backdropFilter:"blur(8px) saturate(1.1)", // Reduced blur and saturation
          WebkitBackdropFilter:"blur(8px) saturate(1.1)",
          border:"0.5px solid var(--border)", // Use theme border
          boxShadow:"inset 0 0.5px 0 rgba(255,255,255,0.08), 0 1px 2px rgba(0,0,0,0.1)", // Softer shadow
          borderRadius:999,
          padding:"12px 20px",
        }}>
          <input
            type="tel"
            value={value}
            onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
            placeholder="Enter your phone"
            maxLength={11}
            style={{
              width:"100%", background:"transparent", border:"none", outline:"none",
              ...IS, color:"#fff", fontSize:15,
            }}
          />
        </div>
      </div>

      {/* bottom sheet */}
      {open && (
        <CountrySheet
          selected={countryCode}
          onSelect={onCountryCode}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// SHARED PRIMITIVES
// ════════════════════════════════════════════════════════════════════════════════
function BackArrow({ onBack }: { onBack: () => void }) {
  return (
    <button onClick={onBack} style={{ width:24, height:24, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", background:"none", border:"none", padding:0 }}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M10 2L4 8L10 14" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  );
}

function Terms() {
  return (
    <p style={{ ...IS, fontSize:11, color:"rgba(255,255,255,0.55)", textAlign:"center", lineHeight:1.7, letterSpacing:"0.08em", margin:0 }}>
      By continuing, you agree to our{" "}
      <span style={{ color:"#fff", fontWeight:600 }}>Terms of Service</span>{" "}
      and{" "}
      <span style={{ color:"#fff", fontWeight:600 }}>Privacy Policy</span>
    </p>
  );
}

// ── Apple-style liquid glass button helpers ───────────────────────────────────
// The key ingredients: high blur, barely-there tinted bg, ultra-thin top shine,
// no heavy outer glow — just a whisper of a shadow below.

function GreenPill({ label, onClick, disabled }: { label:string; onClick?:()=>void; disabled?:boolean }) {
  return (
    <motion.button
      whileHover={disabled ? {} : { background: "var(--primary-hover-bg)", boxShadow: "inset 0 0.5px 0 rgba(255,255,255,0.5), 0 2px 12px var(--primary-hover-shadow)" }}
      whileTap={disabled ? {} : { scale: 0.985, background: "var(--primary-tap-bg)" }}
      onClick={disabled ? undefined : onClick}
      style={{
        width: "100%",
        background: disabled
          ? "rgba(255,255,255,0.07)"
          : "var(--primary-active-bg)",
        backdropFilter: "blur(24px) saturate(1.6)",
        WebkitBackdropFilter: "blur(24px) saturate(1.6)",
        border: disabled
          ? "0.5px solid rgba(255,255,255,0.08)"
          : "0.5px solid var(--primary-active-border)",
        boxShadow: disabled
          ? "inset 0 0.5px 0 rgba(255,255,255,0.08)"
          : "inset 0 0.5px 0 rgba(255,255,255,0.45), 0 1px 8px rgba(0,0,0,0.25)",
        borderRadius: 999,
        padding: "14px 0",
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: disabled ? "default" : "pointer",
        transition: "border 0.2s ease, box-shadow 0.2s ease",
        ...IS,
        color: disabled ? "rgba(255,255,255,0.3)" : "#fff",
        fontSize: 16,
        fontWeight: 500,
        letterSpacing: "0.01em",
      } as React.CSSProperties}
    >
      {label}
    </motion.button>
  );
}

function GhostPill({ label, onClick }: { label:string; onClick?:()=>void }) {
  return (
    <motion.button
      whileHover={{ background: "rgba(255,255,255,0.14)", border: "0.5px solid rgba(255,255,255,0.25)" }}
      whileTap={{ scale: 0.985, background: "rgba(255,255,255,0.08)" }}
      onClick={onClick}
      style={{
        width: "100%",
        background: "rgba(255,255,255,0.1)",
        backdropFilter: "blur(24px) saturate(1.4)",
        WebkitBackdropFilter: "blur(24px) saturate(1.4)",
        border: "0.5px solid rgba(255,255,255,0.18)",
        boxShadow: "inset 0 0.5px 0 rgba(255,255,255,0.35), 0 1px 6px rgba(0,0,0,0.2)",
        borderRadius: 999,
        padding: "14px 0",
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer",
        transition: "border 0.2s ease, background 0.2s ease",
        ...IS, color: "rgba(255,255,255,0.9)", fontSize: 16, fontWeight: 400,
        letterSpacing: "0.01em",
      }}
    >
      {label}
    </motion.button>
  );
}

const socialPaths = {
  wechat: "M10.3789 5.75846C10.5354 5.75846 10.6897 5.76991 10.8425 5.78652C10.4262 3.86762 8.35257 2.44156 5.98589 2.44156C3.33974 2.44156 1.17205 4.22645 1.17205 6.49272C1.17205 7.80066 1.89338 8.87491 3.09832 9.70811L2.61694 11.1414L4.29957 10.3061C4.90204 10.4239 5.38489 10.5453 5.98589 10.5453C6.13687 10.5453 6.28637 10.538 6.43515 10.5262C6.34101 10.208 6.28637 9.87426 6.28637 9.52834C6.28639 7.44738 8.09231 5.75846 10.3789 5.75846ZM7.79108 4.46678C8.15358 4.46678 8.39353 4.70304 8.39353 5.0615C8.39353 5.41847 8.15358 5.65768 7.79108 5.65768C7.43003 5.65768 7.06826 5.41847 7.06826 5.0615C7.06826 4.70304 7.43004 4.46678 7.79108 4.46678ZM4.42213 5.65767C4.06108 5.65767 3.69709 5.41845 3.69709 5.06148C3.69709 4.70302 4.06108 4.46676 4.42213 4.46676C4.78278 4.46676 5.02311 4.70302 5.02311 5.06148C5.02311 5.41847 4.78278 5.65767 4.42213 5.65767ZM14.7726 9.47111C14.7726 7.56661 12.8467 6.01429 10.6838 6.01429C8.39353 6.01429 6.58983 7.56661 6.58983 9.47111C6.58983 11.3784 8.39353 12.9274 10.6838 12.9274C11.163 12.9274 11.6466 12.8085 12.1279 12.6889L13.4485 13.4043L13.0863 12.2141C14.0528 11.4965 14.7726 10.5453 14.7726 9.47111ZM9.3563 8.87491C9.11674 8.87491 8.87494 8.63902 8.87494 8.39832C8.87494 8.16096 9.11674 7.92212 9.3563 7.92212C9.7203 7.92212 9.95878 8.16096 9.95878 8.39832C9.95878 8.63902 9.7203 8.87491 9.3563 8.87491ZM12.0039 8.87491C11.7662 8.87491 11.5259 8.63902 11.5259 8.39832C11.5259 8.16096 11.7662 7.92212 12.0039 7.92212C12.365 7.92212 12.6064 8.16096 12.6064 8.39832C12.6064 8.63902 12.365 8.87491 12.0039 8.87491Z",
  apple: "M12.367 8.50149C12.347 6.47499 14.0195 5.50349 14.094 5.45499C13.154 4.0795 11.69 3.8915 11.1685 3.8695C9.9225 3.7435 8.7375 4.603 8.105 4.603C7.4745 4.603 6.4985 3.888 5.465 3.907C4.107 3.927 2.8545 4.6965 2.15551 5.91299C0.744507 8.36149 1.79401 11.9885 3.1695 13.9745C3.8415 14.9465 4.643 16.038 5.695 15.999C6.708 15.9585 7.0915 15.3435 8.316 15.3435C9.5405 15.3435 9.885 15.999 10.9575 15.979C12.0475 15.9585 12.7385 14.9885 13.406 14.0135C14.1775 12.886 14.4955 11.794 14.514 11.738C14.49 11.727 12.388 10.922 12.367 8.50149ZM10.3525 2.555C10.911 1.8775 11.288 0.937499 11.185 0C10.3805 0.033 9.4055 0.536 8.8285 1.2115C8.3105 1.811 7.8575 2.768 7.979 3.687C8.877 3.757 9.7935 3.2305 10.3525 2.555Z",
  google: "M8 7.01786H14.4732C14.5446 7.41667 14.5804 7.79762 14.5804 8.16071C14.5804 9.45238 14.3095 10.6057 13.7679 11.6205C13.2262 12.6354 12.4539 13.4286 11.4509 14C10.4479 14.5714 9.29762 14.8571 8 14.8571C7.06548 14.8571 6.1756 14.6771 5.33036 14.317C4.48512 13.9568 3.75595 13.4702 3.14286 12.8571C2.52976 12.244 2.04315 11.5149 1.68304 10.6696C1.32292 9.8244 1.14286 8.93452 1.14286 8C1.14286 7.06548 1.32292 6.17559 1.68304 5.33036C2.04315 4.48512 2.52976 3.75595 3.14286 3.14286C3.75595 2.52976 4.48512 2.04315 5.33036 1.68304C6.1756 1.32292 7.06548 1.14286 8 1.14286C9.78571 1.14286 11.3185 1.74107 12.5982 2.9375L10.7321 4.73214C10 4.02381 9.08929 3.66964 8 3.66964C7.23214 3.66964 6.52232 3.8631 5.87054 4.25C5.21875 4.6369 4.70238 5.1622 4.32143 5.82589C3.94048 6.48958 3.75 7.21429 3.75 8C3.75 8.78571 3.94048 9.51042 4.32143 10.1741C4.70238 10.8378 5.21875 11.3631 5.87054 11.75C6.52232 12.1369 7.23214 12.3304 8 12.3304C8.51786 12.3304 8.99405 12.2589 9.42857 12.1161C9.8631 11.9732 10.2202 11.7946 10.5 11.5804C10.7798 11.3661 11.0238 11.122 11.2321 10.8482C11.4405 10.5744 11.5937 10.3155 11.692 10.0714C11.7902 9.82738 11.8571 9.59524 11.8929 9.375H8V7.01786Z",
  email:  "M14.4762 5.55695V12.1905C14.4762 12.4936 14.3558 12.7843 14.1415 12.9986C13.9271 13.2129 13.6364 13.3333 13.3333 13.3333H2.66667C2.36356 13.3333 2.07287 13.2129 1.85854 12.9986C1.64422 12.7843 1.52381 12.4936 1.52381 12.1905V5.55695L2.66667 6.52571V12.1905H13.3333V6.52571L14.4762 5.55695ZM13.3333 2.66667C13.4726 2.66682 13.6107 2.69212 13.741 2.74133C13.9282 2.81266 14.0933 2.93226 14.2194 3.088C14.2878 3.17175 14.3439 3.26473 14.3863 3.36419C14.4358 3.48152 14.4663 3.60876 14.4739 3.74248L14.4762 3.80952V4.19048L8.74171 9.0819C8.54436 9.25025 8.2956 9.34645 8.03633 9.35469C7.77706 9.36292 7.52269 9.28271 7.31505 9.12724L7.25829 9.08152L1.52381 4.19048V3.80952C1.52334 3.59799 1.5818 3.3905 1.69261 3.21031C1.80343 3.03012 1.96224 2.88435 2.15124 2.78933C2.31103 2.70854 2.48761 2.66652 2.66667 2.66667H13.3333ZM13.1619 3.80952H2.8381L8 8.21219L13.1619 3.80952Z",
};

// Content width = 390 - 48*2 = 294px. 4 circles × 64px = 256px.
// space-between distributes the remaining 38px as 3 gaps of ~12.7px,
// making leftmost circle flush with left content edge and rightmost with right edge.
const SOCIAL_SIZE = 64;
const SOCIAL_ICON_SIZE = 16;

function SocialRow() {
  return (
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", width:"100%" }}>
      {(["wechat","apple","google","email"] as const).map((k) => (
        <motion.button 
          key={k} 
          whileHover={{ background: "rgba(255,255,255,0.08)", boxShadow: "inset 0 0.5px 0 rgba(255,255,255,0.15), 0 1px 4px rgba(0,0,0,0.1)" }}
          whileTap={{ scale: 0.94 }}
          style={{
            width:SOCIAL_SIZE, height:SOCIAL_SIZE,
            minWidth:SOCIAL_SIZE, minHeight:SOCIAL_SIZE,
            borderRadius:"50%",
            display:"flex", alignItems:"center", justifyContent:"center",
            background:"rgba(255,255,255,0.05)", // Even more subtle
            backdropFilter:"blur(12px) saturate(1.2)", // Reduced blur and saturation
            WebkitBackdropFilter:"blur(12px) saturate(1.2)",
            border:"0.5px solid rgba(255,255,255,0.1)", // Softer border
            boxShadow:"inset 0 0.5px 0 rgba(255,255,255,0.1), 0 1px 3px rgba(0,0,0,0.1)", // Softer shadow
            cursor:"pointer", padding:0, flexShrink:0,
            transition: "background 0.2s ease"
          }}
        >
          <svg width={SOCIAL_ICON_SIZE} height={SOCIAL_ICON_SIZE} viewBox="0 0 16 16" fill="none" style={{ display:"block", flexShrink:0, width: SOCIAL_ICON_SIZE, height: SOCIAL_ICON_SIZE }}>
            <path d={socialPaths[k]} fill="white" />
          </svg>
        </motion.button>
      ))}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// PAGE LAYOUT — 48px padding, flex column, full height
// ════════════════════════════════════════════════════════════════════════════════
const PAD = 48;

function Page({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      position:"absolute", inset:0,
      display:"flex", flexDirection:"column",
      padding:`0 ${PAD}px`,
      boxSizing:"border-box",
      ...style,
    }}>
      {children}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// SCREENS
// ════════════════════════════════════════════════════════════════════════════════

// ── Home ─────────────────────────────────────────────────────────────────────
function ScreenHome({ onLogin, onSignUp }: { onLogin:()=>void; onSignUp:()=>void }) {
  return (
    <div style={{ position:"absolute", inset:0 }}>
      <VideoBg src={journeyVideo} opacity={0.6} overlay={<GlassOverlayBottomFade />} />
      <Page>
        <div style={{ position:"absolute", left:PAD, right:PAD, bottom:"42.857%", display:"flex", justifyContent:"center", pointerEvents:"none", zIndex:1 }}>
          <p style={SLOGAN_STYLE}>{SLOGAN_TEXT}</p>
        </div>
        <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", paddingBottom:80 }}>
          <BrandBlock />
        </div>
        <div style={{ paddingBottom:36, display:"flex", flexDirection:"column", gap:18, alignItems:"center" }}>
          <div style={{ width:"100%", display:"flex", flexDirection:"column", gap:12 }}>
            <GreenPill label="Continue with Phone" onClick={onLogin} />
            <GhostPill label="Create Account" onClick={onSignUp} />
          </div>
          <p style={{ ...IS, color:"rgba(255,255,255,0.45)", fontSize:11, textAlign:"center", margin:0 }}>
            ────── OR  ──────
          </p>
          <SocialRow />
          <Terms />
        </div>
      </Page>
    </div>
  );
}

type AuthMode = "login" | "signup";

function ScreenAuth({
  mode,
  onMode,
  onBack,
  onGetCode,
  onPasswordLogin,
}: {
  mode: AuthMode;
  onMode: (m: AuthMode) => void;
  onBack:()=>void;
  onGetCode:(p:string)=>void;
  onPasswordLogin:(p:string)=>void;
}) {
  const [loginPhone, setLoginPhone]       = useState("");
  const [loginCountry, setLoginCountry]   = useState("+852");
  const [loginTab, setLoginTab]           = useState<"code"|"password"|"finger">("code");
  const [loginPassword, setLoginPassword] = useState("");

  const [name,    setName]    = useState("");
  const [signPhone,   setSignPhone]   = useState("");
  const [email,   setEmail]   = useState("");
  const [signCountry, setSignCountry] = useState("+852");

  const tabs = [
    { key:"code"    as const, label:"Verification Code" },
    { key:"password"as const, label:"Password" },
    { key:"finger"  as const, label:"FingerPrint" },
  ];

  const validSignUp = name.trim().length > 0 && signPhone.length >= 7;

  const fieldStyle: React.CSSProperties = {
    background:"var(--card)", // Use card background
    backdropFilter:"blur(8px) saturate(1.1)", // Reduced blur and saturation
    WebkitBackdropFilter:"blur(8px) saturate(1.1)",
    border:"0.5px solid var(--border)", // Use theme border
    boxShadow:"inset 0 0.5px 0 rgba(255,255,255,0.08), 0 1px 2px rgba(0,0,0,0.1)", // Softer shadow
    borderRadius:999,
    padding:"12px 20px",
  };
  const inputStyle: React.CSSProperties = {
    width:"100%", background:"transparent", border:"none", outline:"none", ...IS, color:"#fff", fontSize:15,
  };

  return (
    <div style={{ position:"absolute", inset:0 }}>
      <VideoBg src={loginVideo} opacity={0.4} overlay={<GlassOverlayFullSubtle />} />
      <Page>
        <div style={{ height:70 }} />
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <BackArrow onBack={onBack} />
          <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between" }}>
            <p style={{ ...TITLE_STYLE, color:"#fff", fontSize:44, fontWeight:600, lineHeight:1, margin:0, whiteSpace:"nowrap" }}>
              {mode === "login" ? "Login" : "SignUp"}
            </p>
            <MiniBrand />
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={mode}
            initial={{ opacity:0, x: mode === "signup" ? 18 : -18, scale: 0.99 }}
            animate={{ opacity:1, x:0, scale: 1 }}
            exit={{ opacity:0, x: mode === "signup" ? -18 : 18, scale: 0.99 }}
            transition={{ duration:0.28, ease:[0.22, 1, 0.36, 1] }}
            style={{ display:"flex", flexDirection:"column", flex:1 }}
          >
            {mode === "login" ? (
              <>
                <div style={{ height:28 }} />

                <div style={{
                  display:"flex",
                  alignItems:"center",
                  justifyContent:"space-between",
                  gap:24,
                  paddingBottom:2,
                }}>
                  {tabs.map((t) => (
                    <button key={t.key} onClick={() => setLoginTab(t.key)} style={{
                      background:"none",
                      border:"none",
                      borderBottom: loginTab===t.key ? "1.5px solid var(--primary)" : "1.5px solid transparent",
                      borderRadius:0,
                      padding:"4px 0 8px",
                      cursor:"pointer",
                      ...IS,
                      fontSize:12,
                      fontWeight: loginTab===t.key ? 500 : 400,
                      color: loginTab===t.key ? "var(--primary)" : "rgba(255,255,255,0.55)",
                      transition:"color 0.2s ease, border-color 0.2s ease",
                    }}>{t.label}</button>
                  ))}
                </div>

                <div style={{ height:24 }} />

                <AnimatePresence mode="wait">
                  <motion.div key={loginTab}
                    initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-8 }}
                    transition={{ duration:0.18 }}
                    style={{ display:"flex", flexDirection:"column", gap:16 }}
                  >
                    {loginTab === "code" && (
                      <>
                        <PhoneInput value={loginPhone} onChange={setLoginPhone} countryCode={loginCountry} onCountryCode={setLoginCountry} />
                        <GreenPill label="Get Verification Code" onClick={() => onGetCode(loginCountry+" "+loginPhone)} disabled={loginPhone.length < 7} />
                      </>
                    )}
                    {loginTab === "password" && (
                      <>
                        <PhoneInput value={loginPhone} onChange={setLoginPhone} countryCode={loginCountry} onCountryCode={setLoginCountry} />
                        <div style={{ background:"rgba(255,255,255,0.1)", backdropFilter:"blur(24px) saturate(1.4)", WebkitBackdropFilter:"blur(24px) saturate(1.4)",
                          border:"0.5px solid rgba(255,255,255,0.18)", boxShadow:"inset 0 0.5px 0 rgba(255,255,255,0.35)", borderRadius:999, padding:"12px 20px" }}>
                          <input type="password" value={loginPassword} onChange={(e)=>setLoginPassword(e.target.value)}
                            placeholder="Enter your password"
                            style={{ width:"100%", background:"transparent", border:"none", outline:"none", ...IS, color:"#fff", fontSize:15 }} />
                        </div>
                        <GreenPill label="Login" onClick={()=>onPasswordLogin(loginCountry+" "+loginPhone)} disabled={loginPhone.length<7||loginPassword.length<6} />
                      </>
                    )}
                    {loginTab === "finger" && (
                      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:24, paddingTop:16 }}>
                        <div style={{
                          width:110, height:110, borderRadius:"50%",
                          border:"0.5px solid var(--primary-active-border)",
                          boxShadow:"0 0 24px 6px var(--primary-hover-shadow)",
                          display:"flex", alignItems:"center", justifyContent:"center",
                        }}>
                          <FingerprintIcon color="var(--primary)" size={68} />
                        </div>
                        <p style={{ ...IS, color:"rgba(255,255,255,0.65)", fontSize:14, textAlign:"center", margin:0 }}>
                          Place your finger on the sensor
                        </p>
                        <GreenPill label="Authenticate" onClick={()=>onGetCode("biometric")} />
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div style={{ height:16 }} />
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  <span style={{ ...IS, color:"rgba(255,255,255,0.55)", fontSize:12 }}>Don't have an account yet?</span>
                  <button onClick={() => onMode("signup")} style={{ background:"none", border:"none", cursor:"pointer", ...IS, color:"var(--primary)", fontSize:12 }}>
                    SignUp
                  </button>
                </div>

                <div style={{ flex:1 }} />

                <div style={{ paddingBottom:32, display:"flex", flexDirection:"column", gap:18, alignItems:"center" }}>
                  <p style={{ ...IS, color:"rgba(255,255,255,0.45)", fontSize:11, textAlign:"center", margin:0 }}>
                    ──────  OR Login / SignUp Via  ──────
                  </p>
                  <SocialRow />
                  <Terms />
                </div>
              </>
            ) : (
              <>
                <div style={{ height:32 }} />
                <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                  <div style={fieldStyle}>
                    <input type="text" value={name} onChange={(e)=>setName(e.target.value)}
                      placeholder="Your full name" style={inputStyle} />
                  </div>
                  <PhoneInput value={signPhone} onChange={setSignPhone} countryCode={signCountry} onCountryCode={setSignCountry} />
                  <div style={fieldStyle}>
                    <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}
                      placeholder="Email address (optional)" style={inputStyle} />
                  </div>
                  <GreenPill label="Get Verification Code" onClick={()=>onGetCode(signCountry+" "+signPhone)} disabled={!validSignUp} />
                </div>
                <div style={{ height:16 }} />
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  <span style={{ ...IS, color:"rgba(255,255,255,0.55)", fontSize:12 }}>Already have an account?</span>
                  <button onClick={() => onMode("login")} style={{ background:"none", border:"none", cursor:"pointer", ...IS, color:"#9DFF4D", fontSize:12 }}>Log in</button>
                </div>
                <div style={{ flex:1 }} />
                <div style={{ paddingBottom:32, display:"flex", flexDirection:"column", gap:18, alignItems:"center" }}>
                  <p style={{ ...IS, color:"rgba(255,255,255,0.45)", fontSize:11, textAlign:"center", margin:0 }}>
                    ──────  OR Login / SignUp Via  ──────
                  </p>
                  <SocialRow />
                  <Terms />
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </Page>
    </div>
  );
}

// ── Verify ────────────────────────────────────────────────────────────────────
function ScreenVerify({ onBack, onConfirm, phone }: { onBack:()=>void; onConfirm:()=>void; phone:string }) {
  const [digits,  setDigits]  = useState(["","","",""]);
  const [focused, setFocused] = useState<number|null>(0);
  const [countdown, setCD]    = useState(58);
  const refs = Array.from({ length:4 }, () => useRef<HTMLInputElement>(null));

  useEffect(() => { refs[0].current?.focus(); }, []);
  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCD(c=>c-1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  function handleChange(i:number, val:string) {
    const d = val.replace(/\D/g,"").slice(-1);
    const next = [...digits]; next[i] = d; setDigits(next);
    if (d && i < 3) refs[i+1].current?.focus();
  }
  function handleKey(i:number, e:React.KeyboardEvent<HTMLInputElement>) {
    if (e.key==="Backspace" && !digits[i] && i>0) refs[i-1].current?.focus();
  }

  const allFilled = digits.every(d=>d!=="");
  const label = phone.includes("biometric") ? "biometric auth" : phone;

  return (
    <div style={{ position:"absolute", inset:0 }}>
      <VideoBg src={loginVideo} opacity={0.4} overlay={<GlassOverlayFullSubtle />} />
      <Page>
        <div style={{ height:70 }} />
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <BackArrow onBack={onBack} />
          <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between" }}>
            <p style={{ ...TITLE_STYLE, color:"#fff", fontSize:48, fontWeight:600, lineHeight:1, margin:0 }}>Verify</p>
            <MiniBrand />
          </div>
        </div>

        <div style={{ height:24 }} />
        <p style={{ ...IS, color:"rgba(255,255,255,0.75)", fontSize:17, lineHeight:1.5, margin:0 }}>
          Verification Code has been sent to {label}
        </p>

        <div style={{ height:32 }} />

        {/* OTP row */}
        <div style={{ display:"flex", gap:12, justifyContent:"center" }}>
          {digits.map((d,i) => {
            const active = focused===i || d!=="";
            return (
              <div key={i} onClick={()=>refs[i].current?.focus()}
                style={{
                  flex:1, maxWidth:72, height:60, borderRadius:10, cursor:"text",
                  background: active ? "rgba(255,255,255,0.08)" : "var(--card)", // Use card for default, subtle highlight for active
                  border: active ? "0.5px solid var(--primary-active-border)" : "0.5px solid var(--border)", // Subtle border, primary for active
                  boxShadow: active ? "inset 0 0 0 1px var(--primary), 0 0 0 1px var(--primary-active-border), 0 0 8px 0 var(--primary-hover-shadow)" : "none", // Inner glow and subtle outer glow
                  display:"flex", alignItems:"center", justifyContent:"center",
                  transition:"all 0.2s",
                }}
              >
                <input ref={refs[i]} type="tel" inputMode="numeric" maxLength={1} value={d}
                  onChange={(e)=>handleChange(i,e.target.value)}
                  onKeyDown={(e)=>handleKey(i,e)}
                  onFocus={()=>setFocused(i)} onBlur={()=>setFocused(null)}
                  style={{
                    width:"100%", height:"100%", background:"transparent", border:"none", outline:"none",
                    ...IS, color:"#fff", fontSize:26, fontWeight:600, textAlign:"center", caretColor:"var(--primary)",
                  }}
                />
              </div>
            );
          })}
        </div>

        <div style={{ height:18 }} />
        <div style={{ display:"flex", justifyContent:"center" }}>
          {countdown > 0
            ? <p style={{ ...IS, color:"rgba(255,255,255,0.55)", fontSize:12, margin:0 }}>Haven't received it?  Resend ({countdown})</p>
            : <button onClick={()=>setCD(58)} style={{ background:"none", border:"none", cursor:"pointer", ...IS, color:"var(--primary)", fontSize:12 }}>Resend Code</button>
          }
        </div>

        <div style={{ height:24 }} />
        <GreenPill label="Confirm" onClick={allFilled ? onConfirm : undefined} disabled={!allFilled} />

        <div style={{ flex:1 }} />
        <div style={{ paddingBottom:32 }}>
          <Terms />
        </div>
      </Page>
    </div>
  );
}

// ── Journey ───────────────────────────────────────────────────────────────────
function ScreenJourney({ onEnter }: { onEnter:()=>void }) {
  const [showJourneyBg, setShowJourneyBg] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowJourneyBg(true), 180);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div style={{ position:"absolute", inset:0 }}>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: showJourneyBg ? 0 : 1 }}
        transition={{ duration: 1.18, ease: [0.22, 1, 0.36, 1] }}
        style={{ position:"absolute", inset:0 }}
      >
        <VideoBg src={loginVideo} opacity={0.4} overlay={<GlassOverlayBottomFade />} />
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showJourneyBg ? 1 : 0 }}
        transition={{ duration: 1.32, ease: [0.22, 1, 0.36, 1], delay: 0.16 }}
        style={{ position:"absolute", inset:0 }}
      >
        <VideoBg src={journeyVideo} opacity={0.6} overlay={<GlassOverlayBottomFade />} />
      </motion.div>
      <Page>
        <div style={{ flex:1, display:"flex", flexDirection:"column" }}>
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: showJourneyBg ? 1 : 0, y: showJourneyBg ? 0 : 28, scale: showJourneyBg ? 1 : 0.98 }}
            transition={{ duration: 1.08, delay: 0.96, type:"spring", stiffness:215, damping:29 }}
            style={{ display:"flex", alignItems:"center", justifyContent:"center", paddingTop:84 }}
          >
            <BrandBlock />
          </motion.div>
          <div style={{ flex:1 }} />
          <motion.div
            initial={{ opacity: 0, y: 38 }}
            animate={{ opacity: showJourneyBg ? 1 : 0, y: showJourneyBg ? 0 : 38 }}
            transition={{ duration: 1.12, delay: 1.42, type:"spring", stiffness:215, damping:29 }}
            style={{ display:"flex", flexDirection:"column", gap:24, paddingBottom:96 }}
          >
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: showJourneyBg ? 1 : 0, y: showJourneyBg ? 0 : 30 }}
              transition={{ duration: 1.04, delay: 1.62, ease: [0.22, 1, 0.36, 1] }}
              style={{ ...TITLE_STYLE, color:"#fff", fontSize:48, fontWeight:600, lineHeight:1.15, margin:0 }}
            >
              Begin Your<br />Journey!
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: showJourneyBg ? 1 : 0, y: showJourneyBg ? 0 : 18, scale: showJourneyBg ? 1 : 0.96 }}
              transition={{ duration: 0.88, delay: 1.92, type:"spring", stiffness:250, damping:31 }}
            >
              <GreenPill label="Enter" onClick={onEnter} />
            </motion.div>
          </motion.div>
        </div>
      </Page>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// SMART ANIMATE TRANSITIONS — direction-aware spring
// ════════════════════════════════════════════════════════════════════════════════
type Screen = "home"|"auth"|"verify"|"journey";

// Depth map — higher number = deeper in the flow
const DEPTH: Record<Screen, number> = { home:0, auth:1, verify:2, journey:3 };

const springTrans = { type:"spring" as const, stiffness:260, damping:32, mass:1.05 };
const fadeTrans = { duration:0.22, ease:[0.22, 1, 0.36, 1] as [number, number, number, number] };

function useDirection(screen: Screen) {
  const prev = useRef<Screen>(screen);
  const dir  = useRef<1|-1>(1);
  useEffect(() => {
    dir.current  = DEPTH[screen] >= DEPTH[prev.current] ? 1 : -1;
    prev.current = screen;
  });
  return dir.current;
}

// ════════════════════════════════════════════════════════════════════════════════
// ROOT APP
// ════════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [authMode, setAuthMode] = useState<AuthMode>("login");
  const [phone,  setPhone]  = useState("");
  const [overlayState, setOverlayState] = useState<"idle" | "loading" | "success">("idle");
  const [blackPhase, setBlackPhase] = useState<"idle" | "fadeIn" | "hold" | "fadeOut">("idle");
  const dirRef = useRef<1|-1>(1);
  const prevScreen = useRef<Screen>("home");
  const sequenceTimersRef = useRef<number[]>([]);

  function clearSequenceTimers() {
    sequenceTimersRef.current.forEach((timer) => window.clearTimeout(timer));
    sequenceTimersRef.current = [];
  }

  useEffect(() => {
    return () => {
      clearSequenceTimers();
    };
  }, []);

  function navigate(to: Screen) {
    dirRef.current = DEPTH[to] >= DEPTH[prevScreen.current] ? 1 : -1;
    prevScreen.current = to;
    setScreen(to);
  }

  function goVerify(p: string) {
    if (p === "biometric") {
      goJourney(p);
    } else {
      setPhone(p);
      navigate("verify");
    }
  }
  function goJourney(p?: string, state: "loading" | "success" = "loading") {
    if (p) {
      setPhone(p);
    }
    clearSequenceTimers();
    setBlackPhase("idle");
    setOverlayState("loading");

    sequenceTimersRef.current.push(window.setTimeout(() => {
      setOverlayState("success");
    }, 2000));

    sequenceTimersRef.current.push(window.setTimeout(() => {
      setOverlayState("idle");
    }, 3000));

    sequenceTimersRef.current.push(window.setTimeout(() => {
      setBlackPhase("fadeIn");
    }, 3150));

    sequenceTimersRef.current.push(window.setTimeout(() => {
      setBlackPhase("hold");
      navigate("journey");
    }, 4050));

    sequenceTimersRef.current.push(window.setTimeout(() => {
      setBlackPhase("fadeOut");
    }, 4230));

    sequenceTimersRef.current.push(window.setTimeout(() => {
      setBlackPhase("idle");
      clearSequenceTimers();
    }, 5550));
  }

  const renderScreen = () => {
    switch (screen) {
      case "home":
        return (
          <ScreenHome
            onLogin={() => { setAuthMode("login"); navigate("auth"); }}
            onSignUp={() => { setAuthMode("signup"); navigate("auth"); }}
          />
        );
      case "auth":
        return (
          <ScreenAuth
            mode={authMode}
            onMode={setAuthMode}
            onBack={()=>navigate("home")}
            onGetCode={goVerify}
            onPasswordLogin={goJourney}
          />
        );
      case "verify":  return <ScreenVerify  onBack={()=>navigate("auth")} onConfirm={()=>goJourney()} phone={phone} />;
      case "journey": return <ScreenJourney onEnter={()=>navigate("home")} />;
    }
  };

  const dir = dirRef.current;

  return (
    <div style={{ minHeight:"100vh", width:"100%", background:"#0d0d0d", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{
        position:"relative", width:390, height:844,
        borderRadius:44, overflow:"hidden",
        boxShadow:"0 0 0 10px #1c1c1c, 0 40px 80px rgba(0,0,0,0.75)",
      }}>
        <AnimatePresence mode="popLayout" custom={dir}>
          <motion.div
            key={screen}
            custom={dir}
            // @ts-ignore
            initial={(d: number) => ({ x: d * 44, opacity: 0, scale: 0.985 })}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            // @ts-ignore
            exit={(d: number) => ({ x: d * -44, opacity: 0, scale: 0.985 })}
            transition={{ ...springTrans, opacity: fadeTrans }}
            style={{ position:"absolute", inset:0 }}
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
        <BlackTransition phase={blackPhase} />
        <LoadingOverlay state={overlayState} />
      </div>
    </div>
  );
}
