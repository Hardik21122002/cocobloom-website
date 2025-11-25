import { useEffect, useState } from "react";
import api from "@/utils/api";
import { cn } from "@/lib/utils";

export default function DynamicQrCode(props: any) {
  const { className, children } = props || {};
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    api
      .getDynamicQrCode()
      .then((res) => {
        setQrCodeUrl(res?.data?.qrcodeUrl || "https://resource-static.cdn.bcebos.com/img/dynamic-qr-code/feedback.png");
      })
      .catch(() => {
        setQrCodeUrl("https://resource-static.cdn.bcebos.com/img/dynamic-qr-code/feedback.png");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return (
    <div className={cn("flex flex-col items-center justify-center bg-white p-8 rounded-md w-48 mx-auto text-black", className)}>
      <div className="w-32 h-32 flex items-center justify-center pointer-events-none">
        {isLoading && <img className="w-8 h-8" src="https://resource-static.cdn.bcebos.com/img/dynamic-qr-code/spinner.png" alt="Loading" />}
        {!isLoading && (
          <img className="w-full h-full" src={qrCodeUrl} loading="lazy" alt="QR Code" />
        )}
      </div>
      {children}
    </div>
  );
}
