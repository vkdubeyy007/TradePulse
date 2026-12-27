"use client";

import { useState } from "react";
import {
    Box,
    Button,
    TextField,
    MenuItem,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    DialogContentText,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import {
    useAppDispatch,
    useAppSelector,
} from "../../../store/hooks";
import {
    createWatchlist,
    renameWatchlist,
    deleteWatchlist,
    setActiveWatchlist,
    toggleWatchlist,
} from "../watchlistSlice";
import {
    selectWatchlists,
    selectActiveWatchlist,
} from "../watchlistSelectors";
import { initialStocks } from "../../market/marketData";

type DialogMode = "create" | "rename" | "delete";

export default function WatchlistControls() {
    const dispatch = useAppDispatch();

    const lists = useAppSelector(selectWatchlists);
    const activeList = useAppSelector(selectActiveWatchlist);

    const [mode, setMode] = useState<DialogMode | null>(
        null
    );

    const [name, setName] = useState("");

    const duplicateName = lists.some(
        (list) =>
            list.name.toLowerCase() ===
            name.trim().toLowerCase() &&
            (mode !== "rename" || list.id !== activeList?.id)
    );

    const availableStocks = initialStocks.filter(
        (stock) =>
            !activeList?.symbols.includes(stock.symbol)
    );

    function handleSave() {
        if (mode === "delete") {
            if (activeList) {
                dispatch(deleteWatchlist(activeList.id));
            }
        } else {
            if (!name.trim() || duplicateName) return;

            if (mode === "create") {
                dispatch(
                    createWatchlist({
                        id: crypto.randomUUID(),
                        name,
                    })
                );
            }

            if (mode === "rename" && activeList) {
                dispatch(
                    renameWatchlist({
                        id: activeList.id,
                        name,
                    })
                );
            }
        }

        setMode(null);
        setName("");
    }

    return (
        <>
            <Box
                sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: 1,
                    mb: 2,
                }}
            >
                <TextField
                    select
                    size="small"
                    label="Watchlist"
                    value={activeList?.id ?? ""}
                    disabled={lists.length === 0}
                    onChange={(event) =>
                        dispatch(
                            setActiveWatchlist(event.target.value)
                        )
                    }
                    sx={{ minWidth: 180 }}
                >
                    <MenuItem value="" disabled>
                        No watchlist
                    </MenuItem>

                    {lists.map((list) => (
                        <MenuItem key={list.id} value={list.id}>
                            {list.name}
                        </MenuItem>
                    ))}
                </TextField>

                <Button
                    variant="outlined"
                    startIcon={<AddIcon />}
                    onClick={() => {
                        setName("");
                        setMode("create");
                    }}
                >
                    New
                </Button>

                <Button
                    disabled={!activeList}
                    startIcon={<EditOutlinedIcon />}
                    onClick={() => {
                        setName(activeList?.name ?? "");
                        setMode("rename");
                    }}
                >
                    Rename
                </Button>

                <Button
                    color="error"
                    disabled={!activeList}
                    startIcon={<DeleteOutlinedIcon />}
                    onClick={() => setMode("delete")}
                >
                    Delete
                </Button>

                <TextField
                    select
                    size="small"
                    label="Add stock"
                    value=""
                    disabled={
                        !activeList || availableStocks.length === 0
                    }
                    onChange={(event) => {
                        dispatch(
                            toggleWatchlist(event.target.value)
                        );
                    }}
                    sx={{ minWidth: 180 }}
                >
                    <MenuItem value="" disabled>
                        Select stock
                    </MenuItem>

                    {availableStocks.map((stock) => (
                        <MenuItem
                            key={stock.symbol}
                            value={stock.symbol}
                        >
                            {stock.symbol}
                        </MenuItem>
                    ))}
                </TextField>
            </Box>

            <Dialog
                open={mode !== null}
                onClose={() => setMode(null)}
                fullWidth
                maxWidth="xs"
            >
                <DialogTitle>
                    {mode === "create"
                        ? "Create watchlist"
                        : mode === "rename"
                            ? "Rename watchlist"
                            : "Delete watchlist"}
                </DialogTitle>

                <DialogContent>
                    {mode === "delete" ? (
                        <DialogContentText>
                            Delete {activeList?.name} and remove
                            all stocks from this watchlist?
                        </DialogContentText>
                    ) : (
                        <TextField
                            autoFocus
                            fullWidth
                            margin="dense"
                            label="Watchlist name"
                            value={name}
                            onChange={(event) =>
                                setName(event.target.value)
                            }
                            error={duplicateName}
                            helperText={
                                duplicateName
                                    ? "Watchlist name already exists"
                                    : ""
                            }
                            slotProps={{
                                htmlInput: { maxLength: 40 },
                            }}
                        />
                    )}
                </DialogContent>

                <DialogActions>
                    <Button onClick={() => setMode(null)}>
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
                        color={mode === "delete" ? "error" : "primary"}
                        disabled={
                            mode === "delete"
                                ? !activeList
                                : !name.trim() || duplicateName
                        }
                        onClick={handleSave}
                    >
                        {mode === "delete" ? "Delete" : "Save"}
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}