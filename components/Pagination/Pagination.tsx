"use client";

import ReactPaginateImport from "react-paginate";
import css from "./Pagination.module.css";

type ReactPaginateComponent = typeof ReactPaginateImport;

const ReactPaginate: ReactPaginateComponent =
  typeof ReactPaginateImport === "function"
    ? ReactPaginateImport
    : (
        ReactPaginateImport as ReactPaginateComponent & {
          default: ReactPaginateComponent;
        }
      ).default;

interface PaginationProps {
  pageCount: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  pageCount,
  currentPage,
  onPageChange,
}: PaginationProps) {
  return (
    <ReactPaginate
      pageCount={pageCount}
      pageRangeDisplayed={5}
      marginPagesDisplayed={1}
      onPageChange={({ selected }) => onPageChange(selected + 1)}
      forcePage={currentPage - 1}
      containerClassName={css.pagination}
      activeClassName={css.active}
      nextLabel="→"
      previousLabel="←"
      renderOnZeroPageCount={null}
    />
  );
}
