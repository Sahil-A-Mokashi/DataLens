import { useState } from "react";

export default function useOpenDataState() {
  const [openDataQuery, setOpenDataQuery] = useState("transport");

  const [openDataResults, setOpenDataResults] = useState([]);

  const [openDataTotal, setOpenDataTotal] = useState(0);

  const [openDataLoading, setOpenDataLoading] = useState(false);

  const [openDataError, setOpenDataError] = useState("");

  return {
    openDataError,
    openDataLoading,
    openDataQuery,
    openDataResults,
    openDataTotal,
    setOpenDataError,
    setOpenDataLoading,
    setOpenDataQuery,
    setOpenDataResults,
    setOpenDataTotal,
  };
}
