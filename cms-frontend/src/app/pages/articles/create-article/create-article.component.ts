import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ArticleService } from '../../../services/article.service';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-article.component.html',
  styleUrls: ['./create-article.component.css']
})
export class CreateArticleComponent {

  private fb = inject(FormBuilder);
  private articles = inject(ArticleService);
  private router = inject(Router);

  loading = false;
  error = '';

  form = this.fb.group({
    title: ['', Validators.required],
    content: ['', Validators.required]
  });

  submit() {
  if (this.form.invalid) return;

  const data = {
    title: this.form.value.title!,
    content: this.form.value.content!
  };

  this.articles.create(data).subscribe({
    next: () => {
      alert('Article created');
      this.router.navigate(['/articles']);
    },
    error: err => {
      this.error = 'Failed to create article';
      console.error(err);
    }
  });
}

}
