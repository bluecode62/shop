import React from "react";
import Table from 'react-bootstrap/Table';

import { useDispatch, useSelector } from "react-redux";
import { addCount, deleteItem, subCount } from "./store";

export default function Cart() {
  const state = useSelector((state) => state);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>{state.user.name}의 장바구니</h1>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>코드</th>
            <th>이미지</th>
            <th>상품명</th>
            <th>수량</th>
            <th>변경</th>
          </tr>
        </thead>
        <tbody>
         {
          state.cart.map((item, i) => {
            return(
            <tr ket={i}>
              <td>{state.cart[i].id}</td>
              <td>
                <img src={item.image} alt={item.title} style={{width: "80px"}} />
              </td>
              <td>{state.cart[i].title}</td>
              <td>{state.cart[i].count}</td>
              <td>
                <button onClick={() => dispatch(addCount(state.cart[i].id))}>+</button>
                <button onClick={() => dispatch(subCount(state.cart[i].id))}>-</button>
                <button onClick={() => dispatch(deleteItem(state.cart[i].id))}>삭제</button>
              </td>
            </tr>
            )
          })
         }
        </tbody>
      </Table>
    </div>
  );
}
