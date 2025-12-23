import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ArticleService } from '../../../services/article.service';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-article.component.html',
  styleUrls: ['./edit-article.component.css']
})
export class EditArticleComponent {

  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private articles = inject(ArticleService);

  articleId = this.route.snapshot.paramMap.get('id')!;
  loading = false;
  error = '';

  form = this.fb.group({
    title: ['', Validators.required],
    content: ['', Validators.required]
  });

  ngOnInit() {
    this.articles.getById(this.articleId).subscribe((a: any) => {
      this.form.patchValue(a);
    });
  }

  save() {
    if (this.form.invalid) return;

    this.loading = true;

    this.articles.update(this.articleId, this.form.value)
      .subscribe({
        next: () => this.router.navigate(['/articles']),
        error: () => {
          this.error = 'Update failed';
          this.loading = false;
        }
      });
  }
}
