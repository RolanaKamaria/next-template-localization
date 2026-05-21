export function downloadBase64File(
  contentType: string,
  base64Data: string,
  fileName: string,
): void {
  const linkSource = `data:application/octet-stream;base64,${base64Data}`;
  const downloadLink = document.createElement("a");
  downloadLink.href = linkSource;
  downloadLink.download = fileName;
  downloadLink.click();
}

export function downloadBase64FilePDF(
  base64Data: string,
  fileName: string,
): void {
  const linkSource = `data:application/pdf;base64,${base64Data}`;
  const downloadLink = document.createElement("a");
  downloadLink.href = linkSource;
  downloadLink.download = fileName;
  downloadLink.click();
}

export function downloadUrlFile(
  base64Data: string | File,
  fileName?: string,
): void {
  let linkSource: string;
  let name: string;

  if (typeof base64Data === "object" && base64Data instanceof File) {
    linkSource = URL.createObjectURL(base64Data);
    name = base64Data.name;
  } else {
    linkSource = `${process.env.NEXT_PUBLIC_IMAGES_URL}/${base64Data}`;
    name = fileName ?? "download";
  }

  const downloadLink = document.createElement("a");
  downloadLink.href = linkSource;
  downloadLink.download = name;
  downloadLink.target = "_blank";
  downloadLink.click();
}

export function downloadUrlImage(
  base64Data: string | File,
  fileName?: string,
): void {
  let linkSource: string;
  let name: string;

  if (typeof base64Data === "object" && base64Data instanceof File) {
    linkSource = URL.createObjectURL(base64Data);
    name = base64Data.name;
  } else {
    linkSource = `${process.env.NEXT_PUBLIC_IMAGES_URL}${base64Data}`;
    name = fileName ?? "image";
  }

  const downloadLink = document.createElement("a");
  downloadLink.href = linkSource;
  downloadLink.download = name;
  downloadLink.target = "_blank";
  downloadLink.click();
}

export function downloadUrlPDF(
  base64Data: string | File,
  fileName?: string,
): void {
  let linkSource: string;
  let name: string;

  if (typeof base64Data === "object" && base64Data instanceof File) {
    linkSource = URL.createObjectURL(base64Data);
    name = base64Data.name;
  } else {
    linkSource = `${process.env.NEXT_PUBLIC_IMAGES_URL}${base64Data}`;
    name = fileName ?? "document.pdf";
  }

  const downloadLink = document.createElement("a");
  downloadLink.href = linkSource;
  downloadLink.download = name;
  downloadLink.target = "_blank";
  downloadLink.click();
}
