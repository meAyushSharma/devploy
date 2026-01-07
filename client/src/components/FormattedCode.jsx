import { memo } from "react";
import { IoCopy } from "react-icons/io5";
import { MdDelete } from "react-icons/md";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/cjs/styles/prism";

const FormattedCode = memo(({ code, delFun }) => {
  // detect language if code starts with ```lang
  let detectedLang = "javascript";
  let cleanCode = code;

  const match = code.match(/^```(\w+)\n([\s\S]*)```$/);
  if (match) {
    detectedLang = match[1];       // e.g. "python", "js", "ts"
    cleanCode = match[2].trim();   // just the inner code
  }

  return (
    <div className="min-w-[40vw] md:max-w-[100%] w-[300%]">
      <div className="flex font-Satoshi my-6">
        <div className="w-1 bg-gray-500 rounded-lg ml-2"></div>
        <div className="bg-format-code-dark min-w-[40vw] p-4 text-slate-200 font-medium rounded-md ml-2 hover:shadow-2xl cursor-pointer overflow-x-auto">
          
          {/* action icons */}
          <div className="flex justify-end gap-2 mb-2">
            <IoCopy
              className="text-xl cursor-pointer text-slate-500 hover:text-slate-300"
              onClick={() => {
                if (navigator.clipboard) navigator.clipboard.writeText(cleanCode);
              }}
            />
            {delFun && (
              <MdDelete
                onClick={delFun}
                className="cursor-pointer text-slate-500 hover:text-slate-300"
              />
            )}
          </div>

          {/* syntax-highlighted code */}
          <SyntaxHighlighter
            style={vscDarkPlus}
            language={detectedLang}
            PreTag="div"
            customStyle={{
              background: "transparent",
              margin: 0,
              padding: 0,
            }}
          >
            {cleanCode}
          </SyntaxHighlighter>
        </div>
      </div>
    </div>
  );
});

export default FormattedCode;
