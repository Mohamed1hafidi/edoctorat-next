'use client';

import { useMemo, useState } from 'react';

type Props = {
  itemsCount: number;
  itemsPerPage: number;
  onIndexChange: (offset: number) => void;
};

export function OffsetPagination({ itemsCount, itemsPerPage, onIndexChange }: Props) {
  const [currentIndex, setCurrentIndex] = useState(1);

  const indexes = useMemo(() => {
    const total = itemsPerPage > 0 ? Math.ceil(itemsCount / itemsPerPage) : 0;
    return Array.from({ length: total }, (_, i) => i + 1);
  }, [itemsCount, itemsPerPage]);

  if (indexes.length === 0) return null;

  const onClick = (index: number) => {
    if (index + 1 === currentIndex) return;
    onIndexChange(index * itemsPerPage);
    setCurrentIndex(index + 1);
  };

  return (
    <div>
      <ul className="pagination d-flex flex-wrap">
        {indexes.map((i) => (
          <li className="page-item" key={i}>
            <a
              style={{
                backgroundColor: i === currentIndex ? 'blue' : '#fff',
                color: i === currentIndex ? '#fff' : 'blue',
              }}
              className="page-link"
              href="javascript:void(0)"
              onClick={() => onClick(i - 1)}
            >
              {i}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
