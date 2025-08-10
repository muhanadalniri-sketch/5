'use client';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getRecordById } from '@/lib/dexie';
import RecordForm from '@/components/RecordForm';

export default function EditRecord() {
  const params = useParams<{ id: string }>();
  const id = params?.id as string;
  const [initial, setInitial] = useState<any | null>(null);

  useEffect(() => { getRecordById(id).then(setInitial); }, [id]);

  return (
    <div>
      <h2 style={{marginTop:0}}>تعديل السجل / Edit Record</h2>
      <RecordForm initial={initial || undefined} />
    </div>
  );
}
