import { motion } from "framer-motion";

export default function Status() {
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
      <h2 className="text-2xl font-bold text-white mb-4">Check Status</h2>
      <p className="text-white/80 mb-6">This section will list submitted complaints and their statuses.</p>

      {/* Placeholder: example table */}
      <div className="bg-white/5 p-4 rounded-xl border border-white/8">
        <div className="text-white/80">You have no complaints yet.</div>
      </div>
    </motion.div>
  );
}
