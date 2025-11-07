

export const BranchService = {
  getBranchList: async () => {
    const branchList = [
      { id: 1, name: "Kurunagala" },
      { id: 2, name: "Kandy" },
    ];
    return branchList;
  },
};
