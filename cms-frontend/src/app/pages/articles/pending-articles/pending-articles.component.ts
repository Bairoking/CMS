import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArticleService } from '../../../services/article.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pending-articles.component.html'
})
export class PendingArticlesComponent {
  private articles = inject(ArticleService);
  private auth = inject(AuthService);

  pending: any[] = [];

  ngOnInit() {
  this.articles.listArticles().subscribe((res: any[]) => {
    this.pending = res.filter(a => !a.published);
  });
}

  
  canPublish() {
    return this.auth.hasPermission('publish');
  }

  publish(id: string) {
    this.articles.publish(id).subscribe(() => this.ngOnInit());
  }

  unpublish(id: string) {
    this.articles.unpublish(id).subscribe(() => this.ngOnInit());
  }

  can(p: string) {
  return this.auth.hasPermission(p);
}
}
