
import * as XLSX from 'xlsx';
import { EmsRecord } from '../types';
import { EXPORT_COLUMNS, SUPPORTED_UNITS } from '../constants';

export class ExportService {
  /**
   * Maps internal data structure to a flat array for export.
   */
  private static prepareData(records: EmsRecord[]) {
    return records.map(record => {
      const row: any[] = [record.datetime];
      
      SUPPORTED_UNITS.forEach(unit => {
        const data = record.units[unit];
        row.push(data.p);
        row.push(data.q);
        row.push(data.soc);
      });

      return row;
    });
  }

  static downloadXLSX(records: EmsRecord[], fileName: string = 'EMS_Report') {
    const data = this.prepareData(records);
    const worksheetData = [EXPORT_COLUMNS, ...data];
    
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(worksheetData);
    
    XLSX.utils.book_append_sheet(wb, ws, 'Operational Data');
    XLSX.writeFile(wb, `${fileName}.xlsx`);
  }

  static downloadCSV(records: EmsRecord[], fileName: string = 'EMS_Report') {
    const data = this.prepareData(records);
    const worksheetData = [EXPORT_COLUMNS, ...data];
    
    const ws = XLSX.utils.aoa_to_sheet(worksheetData);
    const csvContent = XLSX.utils.sheet_to_csv(ws);
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${fileName}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
