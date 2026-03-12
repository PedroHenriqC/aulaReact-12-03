import { useState } from "react";
import { supabase } from "../lib/supabase";

export function ClientForm({ onSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving) return;

    setSaving(true);

    const { error } = await supabase.from("clients").insert([{ name, email }]);

    if (error) {
      alert("Erro ao salvar: " + error.message);
      setSaving(false);
      return;
    }

    setName("");
    setEmail("");

    onSuccess();

    setSaving(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border rounded-lg p-4 mb-6 flex gap-4"
    >
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nome"
        className="border p-2 flex-1 rounded"
        required
      />

      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        className="border p-2 flex-1 rounded"
        required
      />

      <button
        type="submit"
        disabled={saving}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        {saving ? "Salvando..." : "Salvar Cliente"}
      </button>
    </form>
  );
}
