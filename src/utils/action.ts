const getStatusColor = (status: string) => {
  switch (status) {
    case "DRAFT": 
      return "bg-gray-200 text-gray-700 border-gray-200 hover:bg-gray-300 hover:text-gray-800";
    case "SUBMITTED": 
      return "bg-blue-200 text-blue-700 border-blue-200 hover:bg-blue-300 hover:text-blue-800";
    case "VALIDATED": 
      return "bg-green-200 text-green-700 border-green-200 hover:bg-green-300 hover:text-green-800";
    case "REJECTED": 
      return "bg-red-200 text-red-700 border-red-200 hover:bg-red-300 hover:text-red-800 ";
    default: 
        return "bg-gray-100 text-gray-700 border-gray-200";
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case "DRAFT": 
      return "Bouillon";
    case "SUBMITTED": 
      return "Soumis";
    case "VALIDATED": 
      return "Validé";
    case "REJECTED": 
      return "Rejeté";
    default: 
        return "Inconnu";
  }
};

const STATUS = ["DRAFT", "SUBMITTED", "VALIDATED", "REJECTED"];

export { getStatusColor, getStatusLabel, STATUS };