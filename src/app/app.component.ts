import { Component, OnInit } from '@angular/core';
import { Post } from './post';
import { PostsService } from './posts.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  loadedPost: Post[] = [];
  isFetching = false;
  error: string = '';

  editedPost: Post | null = null;

  postFormValues = {
    title: '',
    content: '',
  };

  //Injecting the PostsService to use its methods for fetching, creating, and deleting posts
  constructor(private postsService: PostsService) {}

  ngOnInit(): void {
    this.isFetching = true;
    this.postsService.fetchPosts().subscribe(
      (posts) => {
        this.isFetching = false;
        this.loadedPost = posts;
      },
      (error) => {
        this.isFetching = false;
        this.error = error.message;
      }
    );
  }

  onCreatePost(postData: Post) {
    this.postsService.createAndStorePost(postData.title, postData.content);
  }

  onEditPost(post: Post) {
    this.editedPost = post;
    this.postFormValues = {
      title: post.title,
      content: post.content,
    };
  }

  onSubmitPost(form: any) {
    const { title, content } = form.value;

    if (this.editedPost && this.editedPost.id) {
      // We are editing an existing post
      this.postsService
        .updatePost(this.editedPost.id, title, content)
        .subscribe(() => {
          this.onFetchPosts(); // Refresh the post list
          form.resetForm(); // Reset form UI
          this.editedPost = null; // Clear editing state
        });
    } else {
      // We are creating a new post
      this.postsService.createAndStorePost(title, content);
      form.resetForm();
    }
  }

  onFetchPosts() {
    this.isFetching = true;
    this.postsService.fetchPosts().subscribe(
      (posts) => {
        this.isFetching = false;
        this.loadedPost = posts;
      },
      (error) => {
        this.isFetching = false;
        this.error = error.message;
      }
    );
  }

  onDeletePost(id: string | any) {
    this.postsService.deletePost(id).subscribe(() => {
      this.loadedPost = this.loadedPost.filter((post) => post.id !== id);
    });
  }

  onClearPosts() {
    this.postsService.deletePosts().subscribe(() => {
      this.loadedPost = [];
    });
  }

  onHandleError() {
    this.error = '';
  }

  resetForm() {
    this.editedPost = null;
    this.postFormValues = { title: '', content: '' };
  }
}
