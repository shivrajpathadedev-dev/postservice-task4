import { Injectable } from '@angular/core';
import { Ipost, IpostRes } from '../model/post';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  editPost$:Subject<Ipost>=new Subject()
PostArr: Array<Ipost> = [
  {
    id: '201',
    title: 'Java',
    content: 'Java is a widely used object-oriented programming language known for its platform independence.'
  },
  {
    id: '202',
    title: 'Python',
    content: 'Python is a high-level programming language popular for web development, data science, and automation.'
  },
  {
    id: '203',
    title: 'HTML',
    content: 'HTML is the standard markup language used to create and structure web pages.'
  },
  {
    id: '204',
    title: 'CSS',
    content: 'CSS is used to style and design web pages with layouts, colors, animations, and responsive features.'
  },
  {
    id: '205',
    title: 'TypeScript',
    content: 'TypeScript is a superset of JavaScript that adds static typing and advanced development features.'
  }
];
  constructor(

  ) { }

  fetchPost():Observable<Ipost[]>{
    return of(this.PostArr)
  }

  createpost(post:Ipost):Observable<IpostRes>{
    this.PostArr.push(post)
    let res={
      msg:`The Post ${post.title} is added successfully!!!`,
      data:post
    }
    return of(res)
  }

  removepost(remove:string): Observable<IpostRes> {
  let get_index = this.PostArr.findIndex(t => t.id === remove);
  let removepost = this.PostArr.splice(get_index, 1);

  return of({
    msg: `The post ${removepost[0].title} is removed successfully!!!`,
    data: removepost[0]
  })
  }

  updatePost(updatePost:Ipost):Observable<IpostRes>{
    let get_index=this.PostArr.findIndex(t=>t.id===updatePost.id)
    this.PostArr[get_index]=updatePost
    return of({
      msg:`the Post ${updatePost.title} is updated successfully!!!`,
      data:updatePost
    })
  }
}
