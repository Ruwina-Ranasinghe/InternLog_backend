export const pagedTasksPipeline = (
    pageIndex: number,
    pageSize: number
) => {
    return [
        {
            $sort: { createdAt: -1 }
        },
        {
            $facet: {
                metadata: [
                    { $count: "total" },
                    { $addFields: { page: pageIndex } }
                ],
                data: [
                    { $skip: pageSize * (pageIndex - 1) },
                    { $limit: pageSize }
                ]
            }
        }
    ];
};
