import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Post } from './post';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  constructor(private http: HttpClient) {}

  createAndStorePost(title: string, content: string) {
    const postData = { title, content };
    return this.http
      .post<{ name: string }>(
        'https://http-client-27c16-default-rtdb.asia-southeast1.firebasedatabase.app/posts.json',
        postData
      )
      .subscribe((responseData) => {
        console.log('Created new post:', responseData);
      });
  }

  fetchPosts() {
    return this.http
      .get<{ [key: string]: Post }>(
        'https://http-client-27c16-default-rtdb.asia-southeast1.firebasedatabase.app/posts.json'
      )
      .pipe(
        map((responseData) => {
          const postsArray: Post[] = [];
          for (const key in responseData) {
            if (responseData.hasOwnProperty(key)) {
              postsArray.push({ ...responseData[key], id: key });
            }
          }
          return postsArray;
        })
      );
  }

  updatePost(id: string, title: string, content: string) {
    return this.http.put(
      `https://http-client-27c16-default-rtdb.asia-southeast1.firebasedatabase.app/posts/${id}.json`,
      { title, content }
    );
  }

  deletePost(id: string) {
    return this.http.delete(
      `https://http-client-27c16-default-rtdb.asia-southeast1.firebasedatabase.app/posts/${id}.json`
    );
  }

  deletePosts() {
    return this.http.delete(
      'https://http-client-27c16-default-rtdb.asia-southeast1.firebasedatabase.app/posts.json'
    );
  }
}
