import { useState } from "react";

export default function useCleaningState() {
  const [columnStrategies, setColumnStrategies] = useState({});

  const [invalidStrategies, setInvalidStrategies] = useState({});

  const [outlierStrategies, setOutlierStrategies] = useState({});

  const [cleaning, setCleaning] = useState(false);

  const [schemaSectionOpen, setSchemaSectionOpen] = useState(true);

  const [missingSectionOpen, setMissingSectionOpen] = useState(false);

  const [invalidSectionOpen, setInvalidSectionOpen] = useState(false);

  const [outlierSectionOpen, setOutlierSectionOpen] = useState(false);

  const [activeIssueType, setActiveIssueType] = useState("invalid");

  const [selectedIssueColumn, setSelectedIssueColumn] = useState({
    missing: "",
    invalid: "",
    outlier: "",
  });

  const [issuePages, setIssuePages] = useState({
    missing: 1,
    invalid: 1,
    outlier: 1,
  });

  const [issuePageInputs, setIssuePageInputs] = useState({
    missing: "",
    invalid: "",
    outlier: "",
  });

  const [issueViewAllRows, setIssueViewAllRows] = useState({
    missing: false,
    invalid: false,
    outlier: false,
  });

  const [invalidExcludedRows, setInvalidExcludedRows] = useState({});

  const [outlierExcludedRows, setOutlierExcludedRows] = useState({});

  const [missingCellsPage, setMissingCellsPage] = useState(1);

  const MISSING_CELLS_PER_PAGE = 10;

  const [schemaSelections, setSchemaSelections] = useState({});

  const [schemaResults, setSchemaResults] = useState({});

  const [schemaLoading, setSchemaLoading] = useState({});

  const [columnManagerOpen, setColumnManagerOpen] = useState(false);

  const [newColumn, setNewColumn] = useState({
    name: "",
    type: "fixed",
    value: "",
    start: "1",
    step: "1",
    startDate: "",
    interval: "daily",
    formula: "",
  });

  const [renameDrafts, setRenameDrafts] = useState({});

  return {
    MISSING_CELLS_PER_PAGE,
    cleaning,
    columnManagerOpen,
    columnStrategies,
    invalidExcludedRows,
    invalidSectionOpen,
    invalidStrategies,
    issuePageInputs,
    issuePages,
    issueViewAllRows,
    missingCellsPage,
    missingSectionOpen,
    newColumn,
    outlierExcludedRows,
    outlierSectionOpen,
    outlierStrategies,
    renameDrafts,
    schemaLoading,
    schemaResults,
    schemaSectionOpen,
    schemaSelections,
    selectedIssueColumn,
    setCleaning,
    setColumnManagerOpen,
    setColumnStrategies,
    setInvalidExcludedRows,
    setInvalidSectionOpen,
    setInvalidStrategies,
    setIssuePageInputs,
    setIssuePages,
    setIssueViewAllRows,
    setMissingCellsPage,
    setMissingSectionOpen,
    setNewColumn,
    setOutlierExcludedRows,
    setOutlierSectionOpen,
    setOutlierStrategies,
    setRenameDrafts,
    setSchemaLoading,
    setSchemaResults,
    setSchemaSectionOpen,
    setSchemaSelections,
    setSelectedIssueColumn,
  };
}
