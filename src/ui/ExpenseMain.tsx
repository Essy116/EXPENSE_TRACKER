import ExpenseSearch from "./ExpenseSearch";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import ExpensesTable from "./ExpensesTable";
import ExpenseModal from "./ExpenseModal";

const ExpenseMain = () => {
  return (
    <div className="p-6 space-y-6">
      <Card className="w-full max-w-4xl mx-auto bg-green-50 border border-green-200 shadow-md rounded-xl">
        <CardHeader className={undefined}>
          <CardTitle className="text-green-600 tracking-wide">
            EXPENSE TRACKING
          </CardTitle>
        </CardHeader>

        <CardContent className={undefined}>
          <div className="grid grid-cols-3 gap-4 items-center mb-6">
            <div className="col-span-2">
              <ExpenseSearch />
            </div>

            <div className="col-span-1 flex justify-end">
              <ExpenseModal />
            </div>
          </div>

          <ExpensesTable />
        </CardContent>

        <CardFooter className="">
          <p className="text-sm text-green-700/60">You can add filters here</p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default ExpenseMain;
