import { useRouter } from "next/navigation";

const MobCatalogue = ({ baseUrl = "", catalogue = [] }) => {
  const router = useRouter();

  const onTabChange = (tabId) => {
    router.push(`${baseUrl}/products?catalogue=${tabId}`);
  };

  return (
    <>
      {catalogue?.length > 0 && (
        <div className="px-4 mt-4">
          <div className="flex flex-wrap justify-center gap-2">
            {catalogue.map((category) => (
              <div
                onClick={() => onTabChange(category?.slug)}
                key={category?._id}
                className="text-center w-[calc(25%-0.5rem)] min-w-[80px]"
              >
                <div className="aspect-square rounded-md overflow-hidden mx-auto">
                  <img
                    src={category?.image}
                    alt={category?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-xs font-semibold text-gray-600 text-center justify-center line-clamp-2 whitespace-pre-line overflow-hidden">
                  {category?.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );

  // return (
  //   <>
  //     {catalogue?.length > 0 && (
  //       <div className="px-4 mt-4">
  //         {/* <h3 className="text-lg font-semibold mb-4 ">Shop by Category</h3> */}
  //         <div className="grid grid-cols-4 gap-2">
  //           {catalogue.map((category) => (
  //             <div
  //               onClick={() => onTabChange(category?.slug)}
  //               key={category?._id}
  //               className="text-center"
  //             >
  //               <div className="aspect-square rounded-md overflow-hidden mx-auto">
  //                 <img
  //                   src={category?.image}
  //                   alt={category?.name}
  //                   className="w-full h-full object-cover"
  //                 />
  //               </div>
  //               <div className="text-xs font-semibold text-gray-600 text-center justify-center line-clamp-2 whitespace-pre-line overflow-hidden">
  //                 {category?.name}
  //               </div>
  //             </div>
  //           ))}
  //         </div>
  //       </div>
  //     )}
  //   </>
  // );
};

export default MobCatalogue;
