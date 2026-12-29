"use client";

import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import DataNotFoundCard from "@/shared/data-not-found";
import { ICategory, Meta } from "@/types";
import { CategoryModal } from "./category-modal";
import { StatusUpdateModal } from "./status-update";

type Props = {
  categories: ICategory[];
  meta?: Meta
};

const CategoryTable = ({ categories, meta }: Props) => {
  if (categories.length === 0) {
    return (
      <DataNotFoundCard
        message="No Category Found"
        description="There was no categoy have been created yet!"
      />
    );
  }

  const startIndex = ((meta?.page ?? 1) - 1) * ((meta?.limit ?? categories.length) || 1) + 1


  return (
    <div className="space-y-4">
      <div className="rounded-lg border">
        <Table className="min-w-[700px] table-fixed">
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">No</TableHead>
              <TableHead className="w-[100px]">Name</TableHead>
              <TableHead className="w-[60px]">Duration</TableHead>
              <TableHead className="w-[300px]">Description</TableHead>
              <TableHead className="w-[110px]">Active Status</TableHead>
              <TableHead className="w-[100px] text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((category: ICategory, idx: number) => {
              const status = category.isActive ? "True" : "False";
              return (
                <TableRow key={category.id}>
                  <TableCell className="font-medium">{idx + startIndex}</TableCell>
                  <TableCell className="whitespace-normal break-words">
                    {category.name}
                  </TableCell>
                  <TableCell className="whitespace-normal break-words">
                    {category.duration}
                  </TableCell>
                  <TableCell className="whitespace-normal break-words">
                    {category.description}
                  </TableCell>
                  <TableCell>
                    <Badge variant={"secondary"}>{status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-2">
                      <StatusUpdateModal
                        id={category.id}
                        name={category.name}
                        status={category.isActive}
                      />
                      <CategoryModal category={category} mode="edit" />
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default CategoryTable;
