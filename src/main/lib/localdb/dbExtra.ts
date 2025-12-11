import { TCollection, TExpense } from "@shared/models";
import { getDataBase, update } from "./main";

export async function getExpenses() {
  const db = await getDataBase();
  return db.data.expense;
}

export async function getCollections() {
  const db = await getDataBase();
  return db.data.collection;
}

export async function updateExpense(expense: TExpense) {
  try {
    await update((table) => {
      table.expense.push(expense);
    });
    return {
      success: true
    };
  } catch (err) {
    return {
      success: false
    };
  }
}

export async function addToCollection(data: TCollection) {
  try {
    await update((table) => {
      const coll = table.collection.find((eachCollection) => eachCollection.date === data.date);

      if (coll) {
        coll.amount += data.amount;
      } else {
        table.collection.push({ date: data.date, amount: data.amount });
      }
    });

    return {
      success: true
    };
  } catch (err) {
    return {
      success: false
    };
  }
}
