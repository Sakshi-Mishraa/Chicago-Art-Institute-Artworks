import { useEffect, useState, useRef } from "react";
import { fetchArtWorks } from "../api/artworkApi";
import { DataTable } from "primereact/datatable";
import { Paginator } from "primereact/paginator";
import { Column } from "primereact/column";
import { OverlayPanel } from "primereact/overlaypanel";
import { Button } from "primereact/button";
import { InputNumber } from "primereact/inputnumber";

//simple TypeScript interface for each artwork item
interface Artwork {
  id: number;
  title: string;
  place_of_origin: string;
  artist_display: string;
  inscriptions: string;
  date_start: number;
  date_end: number;
}

interface ApiResponse {
  data: Artwork[];
  pagination: { total: number };
}

export const ArtWorkTable = () => {
  //for saving feched data from Api
  const [artData, setArtData] = useState<Artwork[]>([]);
  //for loading state
  const [loading, setLoading] = useState<boolean>(false);
  //for pagination
  const [page, setPage] = useState<number>(1);
  const rowsPerPage = 10;
  //for saving totalRecords from Api
  const [totalRecords, setTotalRecords] = useState<number>(0);
  //for individual/multiple row selection
 const [selectedRows, setSelectedRows] = useState<any[]>([]);
  //for custom row selection
  const [selectCount, setSelectCount] = useState<number>(0);
  const op = useRef<OverlayPanel>(null);
  // for storing selected row IDs for persistent selection implementation
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  // fetching data
  const loadArtWorkData = async (page: number) => {
    setLoading(true);
    try {
      const artdata: ApiResponse = await fetchArtWorks(page, rowsPerPage);
      setArtData(artdata.data);
      setTotalRecords(artdata.pagination.total);

      // mark rows as selected if their IDs exist in selectedIds
      const currentSelected = artdata.data.filter((item: any) =>
        selectedIds.includes(item.id)
      );
      setSelectedRows(currentSelected);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadArtWorkData(page);
  }, [page]);

  // handling paginaition
  const onPageChange = (e: any) => setPage(e.page + 1);

  //persistent row selection 
  const handleSelectionChange = (e: any) => {
    const newSelected = e.value;
    setSelectedRows(newSelected);
    // Collect all selected IDs across pages
    const ids = [...selectedIds];
    // Add new ones
    newSelected.forEach((row: any) => {
      if (!ids.includes(row.id)) ids.push(row.id);
    });
    // Remove deselected ones from current page
    artData.forEach((row: any) => {
      if (!newSelected.some((r: any) => r.id === row.id)) {
        const index = ids.indexOf(row.id);
        if (index !== -1) ids.splice(index, 1);
      }
    });
    setSelectedIds(ids);
  };

  //custom row selection
  const handleCustomSelection = () => {
    if (selectCount <= 0 || selectCount > artData.length) {
      alert("Please enter a valid number (1 to " + artData.length + ")");
      return;
    }
    const newSelection = artData.slice(0, selectCount);
    handleSelectionChange({ value: newSelection }); // reusing logic
    op.current?.hide();
  };

  const headerCheckboxTemplate = () => (
    <div className="flex align-items-center gap-2">
      <Button icon="pi pi-chevron-down" className="p-button-text p-button-sm" onClick={(e) => op.current?.toggle(e)} tooltip="Custom Row Selection" />
    </div>
  );

  return (
    <div className="card p-3">
      <h1>Chicago Art Institute Artworks</h1>
      <p className="mt-3">Selected Rows: <strong>{selectedIds.length}</strong></p>
      {/* Overlay Panel */}
      <OverlayPanel ref={op} showCloseIcon>
        <div className="flex flex-column gap-3 p-3">
          <p>Enter number of rows to select (from current page):</p>
          <InputNumber value={selectCount} onValueChange={(e) => setSelectCount(e.value ?? 0)} min={1} max={artData.length} placeholder="e.g. 3"/>
          <Button label="Select" onClick={handleCustomSelection} />
        </div>
      </OverlayPanel>

      {/* DataTable */}
      <DataTable value={artData} loading={loading} dataKey="id" selection={selectedRows}onSelectionChange={handleSelectionChange}>
        <Column selectionMode="multiple" header={headerCheckboxTemplate()}headerStyle={{ width: "4rem" }}/>
        <Column field="title" header="TITLE" />
        <Column field="place_of_origin" header="PLACE OF ORIGIN" />
        <Column field="artist_display" header="ARTIST" />
        <Column field="inscriptions" header="INSCRIPTIONS" />
        <Column field="date_start" header="START DATE" />
        <Column field="date_end" header="END DATE" />
      </DataTable>

      <Paginator first={(page - 1) * rowsPerPage} rows={rowsPerPage} totalRecords={totalRecords} onPageChange={onPageChange}/>
    </div>
  );
};