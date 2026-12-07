import { Globe } from "lucide-react";

export default function PlayOnline() {
  return (
    <section id="play-online" className="py-16 scroll-mt-24" aria-labelledby="play-online-heading">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-glass glow-border rounded-2xl p-8 sm:p-10 text-center">
          <Globe className="w-10 h-10 mx-auto mb-4 text-brand-secondary" />
          <span className="inline-block mb-3 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-semibold">
            Coming Soon
          </span>
          <h2 id="play-online-heading" className="font-display font-bold text-2xl sm:text-3xl text-white mb-3">
            Play Games Online
          </h2>
          <p className="text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Soon you will be able to play our games right in your browser, without installing
            anything from the Play Store.
          </p>
        </div>
      </div>
    </section>
  );
}
