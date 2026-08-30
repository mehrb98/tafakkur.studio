"use client";

import { Button } from "@heroui/react";

export type SimplePaginationProps = {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
};

export function SimplePagination({ page, totalPages, onPageChange }: SimplePaginationProps) {
    const pages = Math.max(1, totalPages);
    return (
        <div className="mt-4 flex items-center justify-end gap-2">
            <Button
                size="sm"
                variant="secondary"
                isDisabled={page <= 1}
                onPress={() => onPageChange(page - 1)}
            >
                Previous
            </Button>
            <span className="text-sm text-zinc-500">
                Page {page} of {pages}
            </span>
            <Button
                size="sm"
                variant="secondary"
                isDisabled={page >= pages}
                onPress={() => onPageChange(page + 1)}
            >
                Next
            </Button>
        </div>
    );
}
