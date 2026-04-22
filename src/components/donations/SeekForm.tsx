import { useState } from "react";
import { toast } from "@/components/ui/sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function SeekForm() {
  const [bloodGroup, setBloodGroup] = useState("");
  const [city, setCity] = useState("");
  const [units, setUnits] = useState(1);

  const queryClient = useQueryClient();
  const createSeek = useMutation(
    async () => {
      const res = await fetch("/api/donations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          flowType: "seek",
          donationType: "blood",
          onBehalf: false,
          beneficiaryName: "",
          beneficiaryBloodGroup: bloodGroup,
          beneficiaryRelation: "",
          city,
          unitsRequired: units,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to create seek request");
      }
      return await res.json();
    },
    {
      onSuccess: () => {
        toast.success("Blood request posted!");
        queryClient.invalidateQueries(["donations"]);
      },
      onError: (err: Error) => toast.error(err.message),
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createSeek.mutate();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto p-6 bg-white/5 backdrop-blur-md rounded-xl">
      <h2 className="text-xl font-bold text-white mb-4">Seek Blood Donation</h2>
      <div>
        <label className="block text-white/70 mb-1">Blood Group</label>
        <input
          type="text"
          required
          value={bloodGroup}
          onChange={(e) => setBloodGroup(e.target.value)}
          className="w-full rounded p-2 bg-white/10 text-white"
        />
      </div>
      <div>
        <label className="block text-white/70 mb-1">City</label>
        <input
          type="text"
          required
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full rounded p-2 bg-white/10 text-white"
        />
      </div>
      <div>
        <label className="block text-white/70 mb-1">Units Required</label>
        <input
          type="number"
          min={1}
          required
          value={units}
          onChange={(e) => setUnits(parseInt(e.target.value))}
          className="w-full rounded p-2 bg-white/10 text-white"
        />
      </div>
      <button
        type="submit"
        disabled={createSeek.isLoading}
        className="w-full py-2 bg-primary/80 text-white rounded hover:bg-primary transition"
      >
        {createSeek.isLoading ? "Posting…" : "Post Request"}
      </button>
    </form>
  );
}
