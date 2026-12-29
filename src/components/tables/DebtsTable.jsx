import { lazy, Suspense, useEffect, useState } from 'react';
import DebtOrReceivableCard from '../DebtOrReceivableCard';
import { Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import ItemFallback from '../fallbacks/ItemFallback';
import { texts } from '../../application-texts/ApplicationTexts';
import { fetchPaidDebt, fetchRemainingDebts } from '../../redux/slices/debtsSlice';
const AddDebtForm = lazy(() => import("../forms/AddDebtForm"));

const DebtsTable = ({statusProp}) => {
  
  const dispatch = useDispatch();
  const debts = useSelector((state) => state.debts.value);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (statusProp === "REMAINING") {
      dispatch(fetchRemainingDebts({}));
    } else {
      dispatch(fetchPaidDebt({}));
    }
  }, [statusProp, dispatch]);

  return (
    <>
      {
        statusProp==="REMAINING" && 
        <div className='container my-2'>
          <Button variant="primary" onClick={() =>setShowForm(true)}>{texts.debtsTable.addDebtButton}</Button> 
          <Suspense fallback={<ItemFallback item={"Debt Form"} />}>
            <AddDebtForm show={showForm} onHide={() => setShowForm(false)} />
          </Suspense>
        </div>
      }
      {
        debts.length > 0?
        <div className='d-flex gap-3 flex-wrap'>
          {
            debts.map((debt) => {
              return <DebtOrReceivableCard key={debt.debtId} serial={0} status={debt.status} from={debt.takenFrom} amount={debt.amount} date={new Date(debt.date)} description={debt.description} name={'debt'} />
            })
          }
        </div>
        :
        <>
          {texts.debtsTable.nothingToShowHere}
        </>
      }
    </>
  )
}

export default DebtsTable