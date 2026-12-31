import { motion } from "framer-motion";

export default function InvitationScreen({ setMode, updateResponse }) {
  return (
    <div className="min-h-screen flex items-center justify-center
      bg-gradient-to-b from-rose-800 via-amber-700 to-indigo-900
      text-white relative overflow-hidden"
    >
      {/* soft city glow */}
      <div className="absolute inset-0
        bg-[radial-gradient(circle_at_bottom,rgba(255,180,120,0.18),transparent_60%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="relative bg-white/15 backdrop-blur-lg
        p-10 rounded-2xl max-w-lg text-center
        shadow-2xl border border-white/20"
      >
        <p className="text-xl leading-relaxed mb-8 text-white/90">
          There’s something I’ve been meaning to say —
          <br /><br />
          You are the best thing which happened to me this year.
          You are the plot twist of my life which I was waiting for so long, the lonely nights I've spent, the quiet evenings I've seen, the boring
          days I've lived, but I always kept wondering what will I feel when I meet someone who'll love me, and here we are, I'm grateful to be here where everyday I
          get a chance to talk to you, to convey my feelings, the romance we do, the tease which make sure to tie our bond even more stronger, I'm grateful
          for all of these. 
          Nikita (my Doraemon🐧) - I love you so much.
        </p>

        <p className="text-lg leading-relaxed mb-8 text-white/80">
          I'm eagerly waiting for the day when we'll be together exploring a new city.
        </p>

        <p className="text-base leading-relaxed mb-10 text-white/70 italic">
          Till then, I miss you so much and I love you ❣️🩷🥹
        </p>

        <div className="flex justify-center gap-6">
        <button
  onClick={() => {
    updateResponse("invitation", "yes");
    setMode("gift");
  }}
  className="px-8 py-3 rounded-full
  bg-amber-400/90 hover:bg-amber-300
  text-black font-medium transition"
>
  I love you too 🩷
</button>

<button
  onClick={() => {
    updateResponse("invitation", "maybe");
    setMode("gift"); 
  }}
  className="px-8 py-3 rounded-full
  bg-white/20 hover:bg-white/30
  text-white font-medium transition"
>
  okay, got it 😏, what else!
</button>

        </div>
      </motion.div>
    </div>
  );
}
