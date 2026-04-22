import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import HospitalCard from '@/components/search/HospitalCard';

interface Hospital {
  id: string;
  name: string;
  address: string;
  imageUrl?: string;
}

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') ?? '';

  const { data: hospitals = [], isLoading, error } = useQuery<Hospital[]>(
    ['hospitals', query],
    async () => {
      const res = await fetch(`/api/hospitals${query ? `?q=${encodeURIComponent(query)}` : ''}`);
      if (!res.ok) throw new Error('Failed to fetch hospitals');
      const json = await res.json();
      return json;
    },
    { enabled: !!query }
  );

  return (
    <section className="p-6">
      <h1 className="text-2xl font-bold text-white mb-6">Hospital Search Results</h1>
      {isLoading && <p className="text-white/70">Loading...</p>}
      {error && <p className="text-red-400">{(error as Error).message}</p>}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {hospitals.map((h) => (
          <HospitalCard
            key={h.id}
            id={h.id}
            name={h.name}
            address={h.address}
            imageUrl={h.imageUrl}
          />
        ))}
      </div>
    </section>
  );
}
