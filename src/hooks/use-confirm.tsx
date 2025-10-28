/* eslint-disable @typescript-eslint/no-unused-vars */
import { JSX, useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

export const useConfirm = (
    title: string,
    message: string
): [() => JSX.Element, () => Promise<unknown>] => {

    const [promise, setPromise] = useState<{ resolve: (value: boolean) => void } | null>(null);

    const confirm = () => new Promise((resolve, reject) => {
        setPromise({ resolve })
    });

    const handleClose = () => {
        setPromise(null)
    };

    const handleCancel = () => {
        promise?.resolve(false)
        handleClose();
    };

    const handleConfirm = () => {
        promise?.resolve(true)
        handleClose();
    };

    const ConfirmDialog = () => (
        <Dialog open={promise !== null}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle className="text-2xl text-red-700 font-semibold">{title}</DialogTitle>
                    <DialogDescription className="font-normal text-black">{message}</DialogDescription>
                </DialogHeader>
                <DialogFooter className="pt-2">
                    <Button onClick={handleCancel} variant={"outline"}>
                        Cancel
                    </Button>
                    <Button onClick={handleConfirm} variant={"destructive"}>
                        Confirm
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )

    return [ConfirmDialog, confirm]
}