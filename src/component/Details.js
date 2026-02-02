import React from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addItem } from './store';

export default function Details(props) {

  const {bests} = props;
  const {id} = useParams();
  const dispatch = useDispatch();
  // let cnt = 3;

  return (
    <div>
      <h1>Details Page</h1>
      <img src={bests[id].image} style={{width: '500px'}} alt="상세페이지 이미지" />
      <h4>{bests[id].title}</h4>
      <p>{bests[id].desc}</p>
      <p>{bests[id].price}</p>
      {/* <p>구매 총 금액: {bests[id].price_two * cnt}</p> */}
      <button onClick={() => {dispatch(addItem({id: bests[id].id, image: bests[id].image, title: bests[id].title, count: 1}))}}>장바구니</button>
    </div>
  )
}
