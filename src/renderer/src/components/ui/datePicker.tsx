"use client";

import { ChevronDownIcon } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export function DatePicker({ label, date, setValue }) {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="flex flex-col gap-y-2">
      <label htmlFor="date">{label}</label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            size={"sm"}
            variant="outline"
            id="date"
            className="justify-between font-normal shadow-none bg-white transition-none dark:bg-zinc-800/100 hover:dark:bg-zinc-700/60"
          >
            {date ? date : "Select date"}
            <ChevronDownIcon />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
          <Calendar
            mode="single"
            captionLayout="dropdown"
            onSelect={(date) => {
              /** converting to toLocalDateString because
               * with ISOString date becomes 1 day earlier upon
               * selecting from date picker
               * for YYYY-MM-DD format used `en-CA`
               */
              setValue("billingDate", date?.toLocaleDateString("en-CA"));
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
