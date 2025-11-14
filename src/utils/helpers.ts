export function storageBack(path: string) {
  return BASE_BACK_STORAGE + path;
}

export const downloadExcelBase64 = (
  base64: string,
  fileName: string = "excel"
) => {
  if (base64) {
    const link = document.createElement("a");
    link.href = `data:application/vnd.ms-excel;base64,${base64}`;
    link.download = fileName + ".xlsx";
    link.click();
  }
};
