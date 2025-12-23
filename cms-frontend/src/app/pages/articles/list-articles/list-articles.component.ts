import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArticleService } from '../../../services/article.service';
import { AuthService } from '../../../services/auth.service';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './list-articles.component.html'
})
export class ListArticlesComponent {
  private articlesApi = inject(ArticleService);
  private auth = inject(AuthService);

  articles: any[] = [];

  ngOnInit() {
    this.articlesApi.getPublished().subscribe({
      next: (res: any) => {
      this.articles = res;
      },
      error: (err: any) => {
        console.error(err);
      }
    });
  }

  can(p: string) {
    return this.auth.hasPermission(p);
  }

  delete(id: string) {
  if (!confirm('Delete article?')) return;

  this.articlesApi.delete(id).subscribe(() => {
    this.articles = this.articles.filter(a => a._id !== id);
  });
}


}
