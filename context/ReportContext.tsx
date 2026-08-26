import React, {
  createContext,
  useContext,
  useState,
} from 'react';

const ReportContext =
  createContext<any>(null);

export const ReportProvider = ({
  children,
}: any) => {

  const [reportState, setReportState] =
    useState(null);

  return (

    <ReportContext.Provider
      value={{
        reportState,
        setReportState,
      }}
    >

      {children}

    </ReportContext.Provider>
  );
};

export const useReportContext =
  () => useContext(ReportContext);