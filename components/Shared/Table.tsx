"use client";
import React, { useState, useEffect, useMemo, ReactNode } from "react";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  SortingState,
  ColumnDef,
} from "@tanstack/react-table";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ArticleIcon from "@mui/icons-material/Article";
import { CircularProgress } from "@mui/material";
import Image from "next/image";
import LinkComponent from "./LinkComponent"; // Assuming LinkComponent is in the same shared folder
import { usePathname } from "next/navigation";
import "./spinner.css";
import { useDispatch } from "react-redux";
import axios from "axios";
import { useSession } from "next-auth/react";
import { makeRequest } from "@/lib/request";
import { downloadBase64File } from "@/lib/downloadBase64File";

// --- Types ---

export type CellType =
  | "cell"
  | "link"
  | "button"
  | "image"
  | "funcButton"
  | "status";

export interface RenderProps {
  data: any;
  fun?: (data: any) => void;
  arr?: any[];
}

export interface TableHeaderItem {
  name: string;
  label: string;
  type?: CellType;
  render?: { type: React.FC<RenderProps>; props: RenderProps };
}

interface TableProps {
  header: TableHeaderItem[];
  tableData: Record<string, any>[];
  pageSize?: number;
  exportUrl: string;
  allow_export?: string;
  token: string;
  loading: boolean;
  storesFilter?: ReactNode;
  id?: string | number;
  page?: number;
  count?: number;
  filters?: Record<string, any>;
  fileName?: string;
  templateURL?: string;
  changePage?: (page: number) => void;
  setSearchText?: (text: string) => void;
}

// --- Component ---

const Table: React.FC<TableProps> = ({
  header,
  tableData,
  pageSize = 5,
  exportUrl,
  allow_export,
  token,
  loading,
  storesFilter,
  id,
  page = 1,
  count = 1,
  filters = {},
  fileName = "exported-table",
  templateURL,
  changePage = () => {},
  setSearchText = () => {},
}) => {
  const path = usePathname();
  const storageKey = `tableVisibility-${path}`;

  const [isMounted, setIsMounted] = useState<boolean>(false);
  const [columnVisibility, setColumnVisibility] = useState<
    Record<string, boolean>
  >({});

  // FIX: Initialized as empty string instead of array, as it is used for text input
  const [text, setText] = useState<string>("");

  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [data, setData] = useState<Record<string, any>[]>([]);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnVisibilityDropdown, setColumnVisibilityDropdown] =
    useState<boolean>(false);

  const dispatch = useDispatch();

  useEffect(() => {
    setIsMounted(true);

    if (typeof window !== "undefined") {
      const savedVisibilityRaw = localStorage.getItem(storageKey);

      if (savedVisibilityRaw) {
        try {
          setColumnVisibility(JSON.parse(savedVisibilityRaw));
        } catch (e) {
          console.error("Failed to parse visibility settings", e);
        }
      } else if (path === "/contact") {
        const columnsToHide = ["company", "method", "shift", "description"];
        const defaultVisibility: Record<string, boolean> = {};

        header.forEach((item) => {
          defaultVisibility[item.name] = !columnsToHide.includes(item.name);
        });

        setColumnVisibility(defaultVisibility);
      }
    }
  }, [path, storageKey, header]);

  useEffect(() => {
    if (typeof window !== "undefined" && isMounted) {
      localStorage.setItem(storageKey, JSON.stringify(columnVisibility));
    }
  }, [columnVisibility, storageKey, isMounted]);

  useEffect(() => {
    setData(tableData);
  }, [tableData]);

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    changePage(1);
    setSearchText(text.toLowerCase());
  };

  const columnHelper = createColumnHelper<Record<string, any>>();

  const columns = useMemo<ColumnDef<Record<string, any>>[]>(
    () =>
      header.map((item) =>
        columnHelper.accessor(item?.name, {
          id: item?.name,
          cell: (info) => <span>{info?.getValue() as ReactNode}</span>,
          header: () => <span>{item.label}</span>,
        }),
      ),
    [header, columnHelper],
  );

  const table = useReactTable({
    data,
    columns,
    initialState: {
      pagination: { pageSize: pageSize || 5 },
    },
    state: {
      sorting,
      columnVisibility: isMounted ? columnVisibility : {},
    },
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
  });

  const exportTable = async (type: string) => {
    try {
      setIsDownloading(true);
      const {
        data: responseData,
        error,
        status,
      } = await makeRequest(
        exportUrl,
        filters,
        { next: { tags: ["excel"] } },
        true,
        token,
      );

      if (responseData?.file) {
        downloadBase64File("csv", responseData.file, `${fileName}.xlsx`);
      }

      setIsDownloading(false);
    } catch (error) {
      setIsDownloading(false);
    }
  };

  const exportTemplate = async (type: string) => {
    try {
      setIsDownloading(true);
      const {
        data: responseData,
        error,
        status,
      } = await makeRequest(
        templateURL || "",
        {
          company_id: id,
        },
        { next: { tags: ["excel"] } },
        true,
        token,
      );

      if (responseData?.file) {
        downloadBase64File("csv", responseData.file, `exported-template.xlsx`);
      }

      setIsDownloading(false);
    } catch (error) {
      setIsDownloading(false);
    }
  };

  const customCell = (col: TableHeaderItem, rowData: Record<string, any>) => {
    if (!col.render) return null;

    const Col = col.render.type;

    return (
      <>
        <Col
          data={rowData}
          fun={col.render.props.fun}
          arr={col.render.props.arr}
        />
      </>
    );
  };

  return (
    <div>
      {loading && (
        <div className="fixed z-[55] top-0 bottom-0 left-0 right-0 bg-black bg-opacity-30 flex justify-center items-center">
          <CircularProgress
            sx={{
              color: "white",
            }}
          />
        </div>
      )}
      <div className="h-full rounded-xl bg-white w-full ">
        <div className="flex flex-col">
          <div>
            <div className="bg-mainColor flex-col md:flex-row flex justify-end">
              <button
                onClick={() => setColumnVisibilityDropdown((p) => !p)}
                className="text-white whitespace-nowrap group font-bold bg-mainColor600 block md:w-fit py-2 px-4 rounded relative">
                <div className="flex items-center space-x-2 justify-between w-full md:w-40 lg:w-64">
                  <span>Column Visibility</span>
                  <ExpandMoreIcon />
                </div>
                <div className="font-medium text-sm">
                  <div
                    className={`text-left absolute top-full left-0 bg-mainColor600 z-10 right-0 ${
                      columnVisibilityDropdown
                        ? "opacity-100 visible"
                        : "opacity-0 invisible "
                    } transition-all`}>
                    <div className="px-1 border-b pb-2 ">
                      <label>
                        <input
                          {...{
                            type: "checkbox",
                            checked: table.getIsAllColumnsVisible(),
                            onChange:
                              table.getToggleAllColumnsVisibilityHandler(),
                          }}
                        />{" "}
                        Toggle All
                      </label>
                    </div>
                    {table.getAllLeafColumns().map((column) => {
                      return (
                        <div key={column.id} className="px-1 py-1">
                          <label className="capitalize">
                            <input
                              {...{
                                type: "checkbox",
                                checked: column.getIsVisible(),
                                onChange: column.getToggleVisibilityHandler(),
                              }}
                            />{" "}
                            {column.id?.replaceAll(/-/g, " ")}
                          </label>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </button>

              <div className="flex md:gap-4 flex-col md:flex-row justify-between w-full md:mx-6 md:py-3 ">
                <form
                  className="relative md:max-w-sm flex items-center ltr:ml-auto rtl:mr-auto h-[35px] md:h-full min-h-[35px] w-full"
                  onSubmit={handleSearch}>
                  <label htmlFor="hs-table-search" className="sr-only">
                    Search
                  </label>
                  <input
                    type="text"
                    name="hs-table-search"
                    id="hs-table-search"
                    className="block w-full h-full pl-10 text-sm border-gray-200 rounded-md  rounded-br-none rounded-tr-none focus:outline-none focus:border-blue-500"
                    placeholder="Search..."
                    onChange={(e) => setText(e.target.value)}
                  />
                  <div className="absolute inset-y-0 ltr:left-0 rtl:right-0 flex items-center pl-4 pointer-events-none">
                    <svg
                      className="h-3.5 w-3.5 text-gray-400"
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      viewBox="0 0 16 16">
                      <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" />
                    </svg>
                  </div>
                  <button
                    type="submit"
                    className="text-white font-semibold h-full px-4 bg-mainColor600 rounded rounded-bl-none rounded-tl-none block">
                    Search
                  </button>
                </form>
                {storesFilter && (
                  <div className="custom-select-container">{storesFilter}</div>
                )}
                {allow_export === "no" ? (
                  <></>
                ) : (
                  <button
                    className="text-white group font-bold bg-mainColor600 block 
                  w-fit h-fit py-2 px-4 rounded relative">
                    <div className="flex items-center space-x-2">
                      <span>Export</span>
                      <ExpandMoreIcon />
                    </div>
                    <div className="font-medium text-sm">
                      <div className="text-left w-[130px] absolute top-full left-0 bg-mainColor600 z-10 right-0 opacity-0 invisible group-focus:opacity-100 group-focus:visible transition-all">
                        <button
                          className="w-full py-2 px-3 text-white space-x-2 flex items-center"
                          onClick={() => exportTable("csv")}>
                          <ArticleIcon className="text-white border-b" />
                          <span>EXCEL</span>
                        </button>
                        {templateURL && (
                          <button
                            className="w-full py-2 px-3 text-white space-x-2 flex items-center"
                            onClick={() => exportTemplate("csv")}>
                            <ArticleIcon className="text-white border-b" />
                            <span>TEMPLATE</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </button>
                )}
              </div>
            </div>
            <div className="overflow-auto">
              <table className="divide-y divide-gray-200 text-[10px] sm:text-xs md:text-sm w-full ">
                <thead className="bg-gray-50 w-full">
                  {table.getHeaderGroups().map((headerGroup) => (
                    <tr key={headerGroup.id}>
                      {headerGroup.headers.map((header) => (
                        <th
                          key={header.id}
                          scope="col"
                          className="px-6 py-3 font-bold text-center uppercase whitespace-pre-wrap border">
                          <span
                            {...{
                              className: `inline-flex items-center space-x-2 group relative  ${
                                header.column.getCanSort()
                                  ? "cursor-pointer select-none"
                                  : ""
                              }`,
                              onClick: header.column.getToggleSortingHandler(),
                            }}>
                            {header.isPlaceholder
                              ? null
                              : flexRender(
                                  header.column.columnDef.header,
                                  header.getContext(),
                                )}
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className={`absolute ltr:-right-4 rtl:-left-4 w-4 h-4 opacity-0 group-hover:!opacity-100 transition-all ${
                                header.column.getIsSorted() === "asc"
                                  ? "opacity-50 rotate-180 "
                                  : header.column.getIsSorted() === "desc"
                                    ? "opacity-50"
                                    : "rotate-180 "
                              }`}
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={1}>
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M17 13l-5 5m0 0l-5-5m5 5V6"
                              />
                            </svg>
                          </span>
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>

                <tbody
                  className="divide-y divide-gray-200 border-gray-200"
                  style={{
                    borderBottom: "1px solid rgb(229 231 235)",
                  }}>
                  {table.getRowModel().rows.length === 0 ? (
                    <tr>
                      <td
                        colSpan={99}
                        className="text-center font-bold text-xl py-6">
                        No Data in table
                      </td>
                    </tr>
                  ) : (
                    table.getRowModel().rows.map((row, idx) => (
                      <tr key={row.id}>
                        {row.getVisibleCells().map((cell) => {
                          const headerConfig = header.find(
                            (h) => h.name === cell.column.id,
                          );
                          const cellValue = cell.getValue() as any;
                          const rowOriginal = cell.row.original;

                          return (
                            <td
                              className={`px-6 py-4 whitespace-nowrap border-r border-l`}
                              key={cell.id}>
                              {headerConfig?.type === "cell" ? (
                                customCell(headerConfig, rowOriginal)
                              ) : headerConfig?.type === "link" ? (
                                <a
                                  href={cellValue || ""}
                                  rel="noreferrer"
                                  className="text-blue-600 font-bold text-center link uppercase">
                                  {headerConfig.name}
                                </a>
                              ) : headerConfig?.type === "button" ? (
                                <LinkComponent
                                  prefetch={false}
                                  href={rowOriginal["view-more"]}
                                  className="text-blue-600 font-bold text-center"
                                  passedObject={rowOriginal?.passedObject}>
                                  VIEW MORE
                                </LinkComponent>
                              ) : headerConfig?.type === "image" ? (
                                <span className="flex justify-center items-center">
                                  <Image
                                    src={`${process.env.NEXT_PUBLIC_IMAGES_URL}/${String(cellValue)}`}
                                    alt="image"
                                    width={
                                      path.toLowerCase().includes("partners")
                                        ? 150
                                        : path
                                              .toLowerCase()
                                              .includes("featured")
                                          ? 130
                                          : 150
                                    }
                                    height={
                                      path.toLowerCase().includes("partners")
                                        ? 100
                                        : path
                                              .toLowerCase()
                                              .includes("featured")
                                          ? 150
                                          : 80
                                    }
                                    loading="lazy"
                                    className={
                                      path.toLowerCase().includes("partners")
                                        ? "bg-black min-w-[150px] w-[150px] h-[100px] object-contain object-center"
                                        : path
                                              .toLowerCase()
                                              .includes("featured")
                                          ? "bg-mainColor300 min-w-[130px] w-[130px] h-auto rounded-[15px] shadow-lg object-contain object-center"
                                          : "bg-mainColor300 min-w-[150px] w-[150px] h-[80px] object-cover object-center"
                                    }
                                  />
                                </span>
                              ) : headerConfig?.type === "funcButton" ? (
                                <>
                                  <button
                                    onClick={() => rowOriginal["view-more"]()}
                                    className="text-blue-600 font-bold text-center">
                                    VIEW MORE
                                  </button>
                                </>
                              ) : (
                                <span
                                  className={`${
                                    headerConfig?.type === "status"
                                      ? `font-semibold uppercase  ${
                                          cellValue === true || cellValue === 1
                                            ? "text-green-600"
                                            : "text-red-600"
                                        }`
                                      : ""
                                  }`}>
                                  {headerConfig?.type === "status"
                                    ? cellValue === true || cellValue === 1
                                      ? "Active"
                                      : "Inactive"
                                    : flexRender(
                                        cell.column.columnDef.cell,
                                        cell.getContext(),
                                      )}
                                </span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            {loading ? (
              <></>
            ) : (
              <>
                <div className="flex items-center gap-2 ltr:ml-auto rtl:mr-auto w-fit my-4 mx-8">
                  <button
                    className="table-nav rounded p-1"
                    onClick={() => {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                      changePage(parseInt(String(page)) - 1);
                    }}
                    disabled={page == 1}>
                    {"< Prev"}
                  </button>
                  <span className="flex items-center gap-1">
                    <strong>
                      {page} of {count}
                    </strong>
                  </span>
                  <button
                    className="table-nav rounded p-1"
                    onClick={() => {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                      changePage(parseInt(String(page)) + 1);
                    }}
                    disabled={page == count}>
                    {"Next >"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Table;
