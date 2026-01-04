import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "../lib/db";
import { ClienteDTO } from "../dto/ClienteDTO";

const collectionRef = collection(db, "clientes");

export async function listar() {
  const snapshot = await getDocs(collectionRef);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as ClienteDTO[];
}

export async function salvar(cliente: ClienteDTO) {
  if (cliente?.id) {
    const ref = doc(db, "clientes", cliente?.id);
    await updateDoc(ref, {
      // codigo: cliente.codigo,
      nome: cliente.nome,
      idade: cliente.idade,
    });
  } else {
    await addDoc(collectionRef, {
      // codigo: cliente.codigo,
      nome: cliente.nome,
      idade: cliente.idade,
    });
  }
}

export async function excluir(id: string) {
  const ref = doc(db, "clientes", id);
  await deleteDoc(ref);
}

export default {
  listar,
  salvar,
  excluir,
};
