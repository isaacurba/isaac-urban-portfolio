import { motion } from "framer-motion"

const SectionHeading = ({ index, eyebrow, title, description, align = "center" }) => {
  const alignment =
    align === "left" ? "items-start text-left" : "items-center text-center mx-auto"

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, margin: "-60px" }}
      className={`flex flex-col max-w-2xl mb-14 ${alignment}`}
    >
      <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-sky-400 mb-3">
        <span className="text-zinc-500">{index}</span>
        <span className="h-px w-6 bg-sky-400/40" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-50">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  )
}

export default SectionHeading
