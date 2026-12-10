import { useState } from 'react'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from './pagination'

export function PaginationExample() {
  const [page, setPage] = useState(1)
  return (
    <Pagination aria-label="分页示例">
      <PaginationContent>
        {[1, 2, 3].map((number) => (
          <PaginationItem key={number}>
            <PaginationLink
              href="#"
              aria-label={`第 ${number} 页`}
              isActive={page === number}
              onClick={(event) => {
                event.preventDefault()
                setPage(number)
              }}
            >
              {number}
            </PaginationLink>
          </PaginationItem>
        ))}
      </PaginationContent>
    </Pagination>
  )
}
