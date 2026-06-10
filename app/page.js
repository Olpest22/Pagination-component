'use client';
import { useState } from 'react';
import Pagination from '../components/Pagination';

export default function Home() {
  const [current, setCurrent] = useState(1);
  const total = 12;

  return (
    <main style={{ padding: '2rem' }}>
      <h1>Pagination Demo</h1>
      <p>Страница {current} из {total}</p>
      <Pagination total={total} current={current} onChange={setCurrent} />
    </main>
  );
}