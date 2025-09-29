import * as React from "react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function SortSelect() {
  return (
    <Select>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Sort" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Sort By</SelectLabel>
          <SelectItem value="time">Time</SelectItem>
          <SelectItem value="a-z">A - Z</SelectItem>
          <SelectItem value="z-a">Z - A</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
