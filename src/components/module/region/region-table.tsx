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
import { IRegion, Meta } from "@/types";
import { RegionModal } from "./region-modal";
import { StatusUpdateModal } from "./status-update";

type Props = {
  regions: IRegion[];
  meta?: Meta;
};

const RegionTable = ({ regions, meta }: Props) => {
  const startIndex =
    ((meta?.page ?? 1) - 1) * ((meta?.limit ?? regions.length) || 1) + 1;

  return (
    <div className="space-y-4">
      <div className="rounded-lg border">
        <Table className="min-w-[640px] table-fixed">
          <TableHeader>
            <TableRow>
              <TableHead className="w-[56px]">No</TableHead>
              <TableHead className="w-[140px]">Area Name</TableHead>
              <TableHead className="w-[190px]">Description</TableHead>
              <TableHead className="w-[110px]">Active Status</TableHead>
              <TableHead className="w-[100px] text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {regions.map((region: IRegion, idx: number) => {
              const status = region.isActive ? "True" : "False";
              return (
                <TableRow key={region.id}>
                  <TableCell className="font-medium">
                    {idx + startIndex}
                  </TableCell>
                  <TableCell className="whitespace-normal break-words">
                    {region.area}
                  </TableCell>
                  <TableCell className="whitespace-normal break-words">
                    {region.description}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-2">
                      <StatusUpdateModal
                        id={region.id}
                        area={region.area}
                        status={region.isActive}
                      />
                      <RegionModal region={region} mode="edit" />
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

export default RegionTable;